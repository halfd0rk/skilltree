import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import VictoryStar from './VictoryStar';
import SkillNode from './SkillNode';
import Connection from './Connection';
import ChoiceModal from './ChoiceModal';
import NodeEditor from './NodeEditor';
import CustomNamesManager from './CustomNamesManager';
import StatsPanel from './StatsPanel';
import ClassSelector from './ClassSelector';
import type { SkillConnection, SkillChoice, SkillNodeData } from '../types';
import { generateSkillTreeData, getSubclassChoices } from '../data';
import { applyNodeOverrides, saveNodeOverride } from '../utils/nodeDataStorage';
import { copyProductionExport } from '../utils/exportForProduction';
import { defaultClassId } from '../classData';

const SkillTree: React.FC = () => {
    const [nodes, setNodes] = useState<SkillNodeData[]>([]);
    const [connections, setConnections] = useState<SkillConnection[]>([]);
    const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
    const [customMaxPoints, setCustomMaxPoints] = useState<number>(20);
    const [isEditMode, setIsEditMode] = useState(false);
    const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
    const [isCustomNamesManagerOpen, setIsCustomNamesManagerOpen] = useState(false);
    const [talentPointsSpent, setTalentPointsSpent] = useState<number>(0);
    const [selectedClassId, setSelectedClassId] = useState<string>(defaultClassId);

    // Pan and Zoom state
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [isPanning, setIsPanning] = useState(false);
    const [startPan, setStartPan] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    // Initialize Data and center view
    useEffect(() => {
        const { nodes: genNodes, connections: genConns } = generateSkillTreeData(selectedClassId);

        // Apply any saved node overrides from localStorage
        const nodesWithOverrides = applyNodeOverrides(genNodes);

        setNodes(nodesWithOverrides);
        setConnections(genConns);

        // Reset talent points when changing class
        setTalentPointsSpent(0);

        // Center the view on load
        if (containerRef.current) {
            const classNode = nodesWithOverrides.find(n => n.id === 'class');
            if (classNode) {
                setPan({
                    x: window.innerWidth / 2 - classNode.position.x,
                    y: window.innerHeight / 2 - classNode.position.y
                });
            }
        }
    }, [selectedClassId]);

    // Mouse wheel zoom
    const handleWheel = useCallback((e: React.WheelEvent) => {
        e.preventDefault();
        const delta = e.deltaY * -0.001;
        const newZoom = Math.min(Math.max(0.5, zoom + delta), 2);
        setZoom(newZoom);
    }, [zoom]);

    // Pan handlers - support middle mouse button and Alt + left click
    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        // Middle mouse button (button 1) or Alt + left click anywhere
        if (e.button === 1 || (e.button === 0 && e.altKey)) {
            e.preventDefault();
            setIsPanning(true);
            setStartPan({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }
    }, [pan]);

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (isPanning) {
            setPan({
                x: e.clientX - startPan.x,
                y: e.clientY - startPan.y
            });
        }
    }, [isPanning, startPan]);

    const handleMouseUp = useCallback((e: React.MouseEvent) => {
        if (e.button === 1 || e.button === 0) {
            setIsPanning(false);
        }
    }, []);

    const handleNodeClick = (id: string) => {
        const node = nodes.find(n => n.id === id);
        if (!node) return;

        if (isEditMode) {
            // In edit mode, allow editing any node (locked, available, or unlocked)
            setEditingNodeId(id);
        } else if (node.status === 'available') {
            // In play mode, open the ChoiceModal for available nodes
            setActiveNodeId(id);
        } else if (id === 'class' && node.status === 'unlocked') {
            // Allow changing subclass if player has spent 10+ skill points
            const skillPointsSpent = nodes
                .filter(n => n.status === 'unlocked' && !isTalentNode(n.id) && n.id !== 'class')
                .reduce((sum, n) => sum + n.cost, 0);

            if (skillPointsSpent >= 10) {
                // Set the class node to available so it can be selected
                const subclasses = getSubclassChoices(selectedClassId);
                const updatedNodes = nodes.map(n => {
                    if (n.id === 'class') {
                        return {
                            ...n,
                            choices: subclasses,
                            status: 'available' as const
                        };
                    }
                    return n;
                });
                setNodes(updatedNodes);
                setActiveNodeId(id);
            }
        }
    };

    // Helper function to remove outermost unlocked nodes until under budget
    const removeOutermostNodes = useCallback((nodeList: SkillNodeData[], maxBudget: number) => {
        const unlockedNodes = nodeList.filter(n => n.status === 'unlocked' && n.id !== 'class');
        const totalSpent = unlockedNodes.reduce((sum, n) => sum + n.cost, 0);

        if (totalSpent <= maxBudget) return nodeList;

        // Sort unlocked nodes by depth (outermost first), then by cost (highest first)
        const sortedByDepth = [...unlockedNodes].sort((a, b) => {
            if (b.depth !== a.depth) return b.depth - a.depth;
            return b.cost - a.cost;
        });

        let currentNodes = nodeList;
        let currentSpent = totalSpent;

        // Remove outermost nodes one by one until under budget
        for (const nodeToRemove of sortedByDepth) {
            if (currentSpent <= maxBudget) break;

            // Find and remove this node and all its dependents
            const findDependentNodes = (nodeId: string, nodesList: SkillNodeData[]): Set<string> => {
                const dependents = new Set<string>();
                const outgoing = connections.filter(c => c.fromNodeId === nodeId);

                outgoing.forEach(conn => {
                    const targetNode = nodesList.find(n => n.id === conn.toNodeId);
                    if (targetNode && targetNode.status === 'unlocked') {
                        dependents.add(conn.toNodeId);
                        findDependentNodes(conn.toNodeId, nodesList).forEach(dep => dependents.add(dep));
                    }
                });

                return dependents;
            };

            const dependents = findDependentNodes(nodeToRemove.id, currentNodes);
            const nodesToReset = new Set([nodeToRemove.id, ...dependents]);

            // Reset these nodes
            currentNodes = currentNodes.map(n => {
                if (nodesToReset.has(n.id)) {
                    currentSpent -= n.cost;
                    return { ...n, status: 'locked' as const, selectedChoiceId: null };
                }
                return n;
            });

            // Re-evaluate available nodes
            currentNodes = currentNodes.map(n => {
                if (n.status === 'locked' && n.id !== 'center') {
                    const incomingConns = connections.filter(c => c.toNodeId === n.id);

                    if (incomingConns.length === 0) return n;

                    // Helper to check if a node is a hybrid or gateway node
                    const isHybridNode = (nodeId: string) => {
                        return nodeId.includes('_') && nodeId.endsWith('-2');
                    };
                    const isGatewayNode = (nodeId: string) => {
                        return nodeId.includes('_') && nodeId.endsWith('-1');
                    };

                    const isHybrid = isHybridNode(n.id);
                    const isGateway = isGatewayNode(n.id);
                    const isTier2Node = n.depth === 2 && !isHybrid && !isGateway;
                    const isTier3Node = n.depth === 3 && !isHybrid && !isGateway;

                    const shouldBeAvailable = (isHybrid || isGateway || isTier2Node || isTier3Node)
                        ? incomingConns.some(conn => {
                            const parentNode = currentNodes.find(node => node.id === conn.fromNodeId);
                            return parentNode && parentNode.status === 'unlocked';
                          })
                        : incomingConns.every(conn => {
                            const parentNode = currentNodes.find(node => node.id === conn.fromNodeId);
                            return parentNode && parentNode.status === 'unlocked';
                          });

                    if (shouldBeAvailable) {
                        return { ...n, status: 'available' as const };
                    }
                }
                return n;
            });
        }

        return currentNodes;
    }, [connections]);

    // Helper to check if a node is a talent node
    const isTalentNode = (nodeId: string) => {
        return nodeId.startsWith('talent-');
    };

    const handleNodeRightClick = (id: string) => {
        const node = nodes.find(n => n.id === id);
        if (!node || node.status !== 'unlocked') return;

        // Right-click class node: reset subclass and all talent nodes, re-open selection
        if (id === 'class') {
            const hasChosenSubclass = node.selectedChoiceId?.startsWith('subclass-');
            if (!hasChosenSubclass) return;

            const subclasses = getSubclassChoices(selectedClassId);
            const updatedNodes = nodes.map(n => {
                if (n.id === 'class') {
                    return { ...n, choices: subclasses, status: 'available' as const, selectedChoiceId: null };
                }
                // Reset all talent nodes
                if (isTalentNode(n.id) && n.status === 'unlocked') {
                    return { ...n, status: 'locked' as const, selectedChoiceId: null };
                }
                return n;
            });
            setNodes(updatedNodes);
            setTalentPointsSpent(0);
            setActiveNodeId('class');
            return;
        }

        // If it's a talent node, decrement talent points spent
        if (isTalentNode(id)) {
            const updatedNodes = nodes.map(n => {
                if (n.id === id) {
                    return { ...n, status: 'locked' as const, selectedChoiceId: null };
                }
                return n;
            });
            setNodes(updatedNodes);
            setTalentPointsSpent(prev => Math.max(0, prev - node.cost));
            return;
        }

        // Helper to check if a node is a hybrid or gateway node
        const isHybridNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-2');
        };
        const isGatewayNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-1');
        };

        // Build a set of all nodes that will be locked (the clicked node + ALL downstream nodes)
        const nodesToLock = new Set<string>([id]);

        // Use BFS to find all downstream nodes (follow outgoing connections)
        const queue = [id];
        while (queue.length > 0) {
            const currentId = queue.shift()!;

            // Find all outgoing connections from this node
            const outgoingConns = connections.filter(c => c.fromNodeId === currentId);

            for (const conn of outgoingConns) {
                const childNode = nodes.find(n => n.id === conn.toNodeId);
                if (!childNode) continue;
                if (childNode.id === 'class') continue;
                if (nodesToLock.has(childNode.id)) continue; // Already being locked
                if (childNode.status !== 'unlocked') continue; // Only lock unlocked nodes

                // Lock ALL downstream unlocked nodes unconditionally
                nodesToLock.add(childNode.id);
                queue.push(childNode.id);
            }
        }

        // Reset all nodes in nodesToLock to locked state
        let updatedNodes = nodes.map(n => {
            if (nodesToLock.has(n.id)) {
                return { ...n, status: 'locked' as const, selectedChoiceId: null };
            }
            return n;
        });

        // Now re-evaluate ALL non-unlocked nodes to determine correct status
        // - "available" nodes may need to become "locked" if they lost their parent prerequisites
        // - "locked" nodes may need to become "available" if they still have parent prerequisites
        updatedNodes = updatedNodes.map(n => {
            // Skip class node, talent nodes, and already unlocked nodes
            if (n.id === 'class' || isTalentNode(n.id) || n.status === 'unlocked') {
                return n;
            }

            const incomingConns = connections.filter(c => c.toNodeId === n.id);

            if (incomingConns.length === 0) {
                return { ...n, status: 'locked' as const }; // No parents, must be locked
            }

            // Check node type using the helper functions
            const isHybrid = isHybridNode(n.id);
            const isGateway = isGatewayNode(n.id);
            const isTier2Node = n.depth === 2 && !isHybrid && !isGateway;
            const isTier3Node = n.depth === 3 && !isHybrid && !isGateway;

            // Hybrid nodes, gateway nodes, tier-2, and tier-3 nodes only need ONE parent unlocked
            // All other nodes need ALL parents unlocked
            const shouldBeAvailable = (isHybrid || isGateway || isTier2Node || isTier3Node)
                ? incomingConns.some(conn => {
                    const parentNode = updatedNodes.find(node => node.id === conn.fromNodeId);
                    return parentNode && parentNode.status === 'unlocked';
                  })
                : incomingConns.every(conn => {
                    const parentNode = updatedNodes.find(node => node.id === conn.fromNodeId);
                    return parentNode && parentNode.status === 'unlocked';
                  });

            if (shouldBeAvailable) {
                return { ...n, status: 'available' as const };
            } else {
                return { ...n, status: 'locked' as const };
            }
        });

        setNodes(updatedNodes);
    };

    const handleChoiceSelect = (choice: SkillChoice) => {
        if (!activeNodeId) return;

        const nodeToUnlock = nodes.find(n => n.id === activeNodeId);
        if (!nodeToUnlock) return;

        // Check if this is a subclass change - reset all talent nodes
        if (activeNodeId === 'class' && choice.id.startsWith('subclass-')) {
            const updatedNodes = nodes.map(n => {
                if (n.id === 'class') {
                    return { ...n, status: 'unlocked' as const, selectedChoiceId: choice.id };
                }
                // Reset all talent nodes when subclass changes
                if (isTalentNode(n.id) && n.status === 'unlocked') {
                    return { ...n, status: 'locked' as const, selectedChoiceId: null };
                }
                return n;
            });
            setNodes(updatedNodes);
            setTalentPointsSpent(0); // Reset talent points spent
            setActiveNodeId(null);
            return;
        }

        // Check if this is a talent node - uses talent points instead of skill points
        if (isTalentNode(activeNodeId)) {
            // Calculate available talent points based on skill points spent
            const skillPointsSpent = nodes
                .filter(n => n.status === 'unlocked' && !isTalentNode(n.id) && n.id !== 'class')
                .reduce((sum, node) => sum + node.cost, 0);

            // Talent points are earned at 10, 15, 20 skill points spent
            let availableTalentPoints = 0;
            if (skillPointsSpent >= 10) availableTalentPoints++;
            if (skillPointsSpent >= 15) availableTalentPoints++;
            if (skillPointsSpent >= 20) availableTalentPoints++;

            // Check if we have enough talent points
            if (talentPointsSpent + nodeToUnlock.cost > availableTalentPoints) {
                // Cannot unlock - not enough talent points
                setActiveNodeId(null);
                return;
            }

            // Unlock the talent node and increment talent points spent
            const newNodes = nodes.map(n => {
                if (n.id === activeNodeId) {
                    return { ...n, status: 'unlocked' as const, selectedChoiceId: choice.id };
                }
                return n;
            });

            setNodes(newNodes);
            setTalentPointsSpent(talentPointsSpent + nodeToUnlock.cost);
            setActiveNodeId(null);
            return;
        }

        // Check if unlocking this node would exceed the skill point budget
        const currentPointsSpent = nodes
            .filter(n => n.status === 'unlocked' && !isTalentNode(n.id) && n.id !== 'class')
            .reduce((sum, node) => sum + node.cost, 0);

        const maxAllowed = customMaxPoints;

        if (currentPointsSpent + nodeToUnlock.cost > maxAllowed) {
            // Cannot unlock - would exceed budget
            setActiveNodeId(null);
            return;
        }

        // 1. Update the current node (Unlock it, set choice)
        const newNodes = nodes.map(n => {
            if (n.id === activeNodeId) {
                return { ...n, status: 'unlocked' as const, selectedChoiceId: choice.id };
            }
            return n;
        });

        // 2. Unlock connected children (make them available based on parent unlock logic)
        // Find all connections FROM activeNodeId
        const outgoingConns = connections.filter(c => c.fromNodeId === activeNodeId);
        const targetIds = outgoingConns.map(c => c.toNodeId);

        // Helper to check if a node is a hybrid or gateway node
        const isHybridNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-2');
        };
        const isGatewayNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-1');
        };

        const updatedNodes = newNodes.map(n => {
            if (targetIds.includes(n.id) && n.status === 'locked') {
                const incomingConns = connections.filter(c => c.toNodeId === n.id);

                // Check node type using helper functions
                const isHybrid = isHybridNode(n.id);
                const isGateway = isGatewayNode(n.id);
                const isTier2Node = n.depth === 2 && !isHybrid && !isGateway;
                const isTier3Node = n.depth === 3 && !isHybrid && !isGateway;

                // Hybrid nodes, gateway nodes, tier-2, and tier-3 nodes only need ONE parent unlocked
                // All other nodes need ALL parents unlocked
                const shouldBeAvailable = (isHybrid || isGateway || isTier2Node || isTier3Node)
                    ? incomingConns.some(conn => {
                        const parentNode = newNodes.find(node => node.id === conn.fromNodeId);
                        return parentNode && parentNode.status === 'unlocked';
                      })
                    : incomingConns.every(conn => {
                        const parentNode = newNodes.find(node => node.id === conn.fromNodeId);
                        return parentNode && parentNode.status === 'unlocked';
                      });

                if (shouldBeAvailable) {
                    return { ...n, status: 'available' as const };
                }
            }
            return n;
        });

        setNodes(updatedNodes);
        setActiveNodeId(null);
    };

    const handleMaxPointsChange = useCallback((newMax: number) => {
        setCustomMaxPoints(newMax);

        // If new max is lower than current spending, remove outermost nodes
        const currentSpent = nodes
            .filter(n => n.status === 'unlocked')
            .reduce((sum, node) => sum + node.cost, 0);

        if (currentSpent > newMax) {
            const adjustedNodes = removeOutermostNodes(nodes, newMax);
            setNodes(adjustedNodes);
        }
    }, [nodes, removeOutermostNodes]);

    // Reset all skill points
    const handleResetSkillPoints = useCallback(() => {
        // Reset all nodes except class node
        const resetNodes = nodes.map(n => {
            if (n.id === 'class') {
                // Reset class node to base state
                return { ...n, status: 'unlocked' as const, selectedChoiceId: 'class-base' };
            }
            if (n.depth === 1) {
                // Make tier-1 nodes available from the start
                return { ...n, status: 'available' as const, selectedChoiceId: null };
            }
            // Reset all other nodes to locked
            return { ...n, status: 'locked' as const, selectedChoiceId: null };
        });

        setNodes(resetNodes);
        setTalentPointsSpent(0); // Also reset talent points since subclass is reset
    }, [nodes]);

    // Reset all talent points
    const handleResetTalentPoints = useCallback(() => {
        // Reset only talent nodes
        const resetNodes = nodes.map(n => {
            if (isTalentNode(n.id) && n.status === 'unlocked') {
                return { ...n, status: 'locked' as const, selectedChoiceId: null };
            }
            return n;
        });

        setNodes(resetNodes);
        setTalentPointsSpent(0);
    }, [nodes]);

    // Random assignment of skill points
    const handleRandomAssign = useCallback(() => {
        // Helper to check if a node is a hybrid or gateway node
        const isHybridNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-2');
        };
        const isGatewayNode = (nodeId: string) => {
            return nodeId.includes('_') && nodeId.endsWith('-1');
        };

        // Start fresh - reset all nodes except class node
        let currentNodes: SkillNodeData[] = nodes.map(n => {
            if (n.id === 'class') {
                return { ...n, status: 'unlocked' as const, selectedChoiceId: 'class-base' };
            }
            if (n.depth === 1) {
                // Make tier-1 nodes available from the start
                return { ...n, status: 'available' as const, selectedChoiceId: null };
            }
            return { ...n, status: 'locked' as const, selectedChoiceId: null };
        });

        let pointsSpent = 0;
        const maxPoints = customMaxPoints;

        // Keep unlocking random available nodes until we hit the budget
        while (pointsSpent < maxPoints) {
            // Find all available nodes that we can afford (excluding talents)
            const availableNodes = currentNodes.filter(n =>
                n.status === 'available' &&
                !isTalentNode(n.id) &&
                n.cost + pointsSpent <= maxPoints
            );

            if (availableNodes.length === 0) break;

            // Pick a random available node
            const randomIndex = Math.floor(Math.random() * availableNodes.length);
            const nodeToUnlock = availableNodes[randomIndex];

            // Unlock the node with a random choice
            const randomChoiceIndex = Math.floor(Math.random() * nodeToUnlock.choices.length);
            const selectedChoice = nodeToUnlock.choices[randomChoiceIndex];

            currentNodes = currentNodes.map(n => {
                if (n.id === nodeToUnlock.id) {
                    return { ...n, status: 'unlocked' as const, selectedChoiceId: selectedChoice.id };
                }
                return n;
            });

            pointsSpent += nodeToUnlock.cost;

            // Update availability of children
            const outgoingConns = connections.filter(c => c.fromNodeId === nodeToUnlock.id);
            const targetIds = outgoingConns.map(c => c.toNodeId);

            currentNodes = currentNodes.map(n => {
                if (targetIds.includes(n.id) && n.status === 'locked' && !isTalentNode(n.id)) {
                    const incomingConns = connections.filter(c => c.toNodeId === n.id);

                    const isHybrid = isHybridNode(n.id);
                    const isGateway = isGatewayNode(n.id);
                    const isTier2Node = n.depth === 2 && !isHybrid && !isGateway;
                    const isTier3Node = n.depth === 3 && !isHybrid && !isGateway;

                    const shouldBeAvailable = (isHybrid || isGateway || isTier2Node || isTier3Node)
                        ? incomingConns.some(conn => {
                            const parentNode = currentNodes.find(node => node.id === conn.fromNodeId);
                            return parentNode && parentNode.status === 'unlocked';
                          })
                        : incomingConns.every(conn => {
                            const parentNode = currentNodes.find(node => node.id === conn.fromNodeId);
                            return parentNode && parentNode.status === 'unlocked';
                          });

                    if (shouldBeAvailable) {
                        return { ...n, status: 'available' as const };
                    }
                }
                return n;
            });
        }

        setNodes(currentNodes);
        setTalentPointsSpent(0);
    }, [nodes, connections, customMaxPoints]);

    const handleNodeUpdate = (updatedNode: SkillNodeData) => {
        const oldNodeId = editingNodeId;

        // Update the node in the nodes array
        const updatedNodes = nodes.map(n =>
            n.id === oldNodeId ? updatedNode : n
        );

        setNodes(updatedNodes);
        setEditingNodeId(null);

        // Save the node override to localStorage
        saveNodeOverride(updatedNode.id, updatedNode.choices);

        // Show success message
        alert(`✅ Changes saved! Node "${updatedNode.id}" has been updated and will persist across sessions.`);
    };

    const activeNode = nodes.find(n => n.id === activeNodeId);

    // Calculate stats
    const stats = useMemo(() => {
        const unlockedNodes = nodes.filter(n => n.status === 'unlocked');
        // Sum up actual costs for skill points (excluding talent nodes and class node)
        const pointsSpent = unlockedNodes
            .filter(n => !isTalentNode(n.id) && n.id !== 'class')
            .reduce((sum, node) => sum + node.cost, 0);
        const maxPoints = customMaxPoints;

        // Calculate available and spent talent points
        let availableTalentPoints = 0;
        if (pointsSpent >= 10) availableTalentPoints++;
        if (pointsSpent >= 15) availableTalentPoints++;
        if (pointsSpent >= 20) availableTalentPoints++;

        // Check if a subclass has been selected
        const classNode = nodes.find(n => n.id === 'class');
        const selectedSubclass = classNode?.selectedChoiceId;
        const hasSubclass = selectedSubclass && selectedSubclass.startsWith('subclass-');

        // Map shortName to full stat name
        const shortNameToStat: Record<string, string> = {
            'str': 'Strength',
            'int': 'Intellect',
            'dex': 'Dexterity',
            'wis': 'Wisdom',
            'pre': 'Presence',
            'tou': 'Toughness',
        };

        const statPointsByBranch: Record<string, number> = {
            'Strength': 0,
            'Intellect': 0,
            'Dexterity': 0,
            'Wisdom': 0,
            'Presence': 0,
            'Toughness': 0,
        };

        unlockedNodes.forEach(node => {
            // Check for main branch nodes (e.g., str-1, int-2, dex-3, wis-4)
            const mainBranchMatch = node.id.match(/^(str|int|dex|wis|pre|tou)-(\d+)$/);
            if (mainBranchMatch) {
                const [, shortName, tierStr] = mainBranchMatch;
                const tier = parseInt(tierStr, 10);
                const statName = shortNameToStat[shortName];
                if (statName) {
                    statPointsByBranch[statName] += tier;
                }
                return;
            }

            // Check for hybrid/gateway nodes (e.g., str_int-1, str_int-2)
            const hybridMatch = node.id.match(/^(str|int|dex|wis|pre|tou)_(str|int|dex|wis|pre|tou)-(\d+)$/);
            if (hybridMatch) {
                const [, shortName1, shortName2, tierStr] = hybridMatch;
                const tier = parseInt(tierStr, 10);
                const statName1 = shortNameToStat[shortName1];
                const statName2 = shortNameToStat[shortName2];
                if (statName1) {
                    statPointsByBranch[statName1] += tier;
                }
                if (statName2) {
                    statPointsByBranch[statName2] += tier;
                }
            }
        });

        return {
            pointsSpent,
            maxPoints,
            statPointsByBranch,
            isAtMaxBudget: pointsSpent >= maxPoints,
            talentPointsSpent,
            availableTalentPoints,
            maxTalentPoints: 3,
            hasSubclass,
            selectedSubclass
        };
    }, [nodes, customMaxPoints, talentPointsSpent]);

    // Check if player has reached 10 points and unlock subclass selection for class node
    useEffect(() => {
        if (stats.pointsSpent >= 10) {
            const classNode = nodes.find(n => n.id === 'class');
            // Only prompt for subclass if they still have the base class (haven't chosen yet)
            if (classNode && classNode.selectedChoiceId === 'class-base') {
                // Update class node to have subclass choices
                const subclasses = getSubclassChoices(selectedClassId);
                const updatedNodes = nodes.map(n => {
                    if (n.id === 'class') {
                        return {
                            ...n,
                            choices: subclasses,
                            selectedChoiceId: null, // Reset selection to force user to choose
                            status: 'available' as const
                        };
                    }
                    return n;
                });
                setNodes(updatedNodes);
            }
        }
    }, [stats.pointsSpent]);

    // Update talent node availability based on available talent points AND subclass selection
    useEffect(() => {
        const updatedNodes = nodes.map(n => {
            if (isTalentNode(n.id)) {
                // Talent nodes only become available when:
                // 1. A subclass has been chosen
                // 2. There are unspent talent points
                const canBeAvailable = stats.hasSubclass && stats.availableTalentPoints > talentPointsSpent;

                if (n.status === 'locked' && canBeAvailable) {
                    return { ...n, status: 'available' as const };
                }
                // Hide availability when requirements not met
                if (n.status === 'available' && !canBeAvailable) {
                    return { ...n, status: 'locked' as const };
                }
            }
            return n;
        });

        // Only update if there's a change to avoid infinite loops
        const hasChange = updatedNodes.some((n, i) => n.status !== nodes[i].status);
        if (hasChange) {
            setNodes(updatedNodes);
        }
    }, [stats.availableTalentPoints, stats.hasSubclass, talentPointsSpent, nodes]);

    return (
        <div
            className="skill-tree-container"
            ref={containerRef}
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
        >
            <div
                className="skill-tree-canvas"
                style={{
                    transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                    transformOrigin: '0 0',
                    width: '100%',
                    height: '100%',
                    position: 'relative'
                }}
            >
                {/* Connections Layer (SVG) */}
                <svg
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        pointerEvents: 'none',
                        overflow: 'visible'
                    }}
                    width="2000"
                    height="1600"
                >
                <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="10" refX="28" refY="3" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill="#444" />
                    </marker>
                </defs>
                {connections.map(edge => {
                    const fromNode = nodes.find(n => n.id === edge.fromNodeId);
                    const toNode = nodes.find(n => n.id === edge.toNodeId);

                    if (!fromNode || !toNode) return null;

                    // Determine connection status
                    const fromUnlocked = fromNode.status === 'unlocked';
                    const toUnlocked = toNode.status === 'unlocked';
                    const toAvailable = toNode.status === 'available';

                    let status: 'active' | 'inactive' | 'potential';
                    if (fromUnlocked && toUnlocked) {
                        // Both nodes unlocked - fully active
                        status = 'active';
                    } else if (fromUnlocked && toAvailable) {
                        // From unlocked, to available - potential path
                        status = 'potential';
                    } else {
                        status = 'inactive';
                    }

                    // For connections from class node, use target node's color
                    // Otherwise use source node's selected choice color
                    let color;
                    if (fromNode.id === 'class') {
                        // Use the first choice color from the target node
                        color = toNode.choices[0]?.color;
                    } else {
                        color = fromNode.choices.find(c => c.id === fromNode.selectedChoiceId)?.color;
                    }

                    return (
                        <Connection
                            key={edge.id}
                            start={fromNode.position}
                            end={toNode.position}
                            status={status}
                            color={color}
                            isAtMaxBudget={stats.isAtMaxBudget}
                        />
                    );
                })}
            </svg>

            {/* Nodes Layer */}
            {nodes.map(node => (
                <SkillNode
                    key={node.id}
                    data={node}
                    onClick={handleNodeClick}
                    onRightClick={handleNodeRightClick}
                    isAtMaxBudget={stats.isAtMaxBudget}
                    canChooseSubclass={stats.pointsSpent >= 10}
                    hasSubclass={!!stats.hasSubclass}
                    selectedSubclass={stats.selectedSubclass}
                    isEditMode={isEditMode}
                />
            ))}
            </div>

            {/* Choice Modal - Outside zoom/pan transform */}
            {activeNode && !isEditMode && (
                <ChoiceModal
                    choices={
                        // For talent nodes, filter choices based on selected subclass
                        isTalentNode(activeNode.id) && stats.selectedSubclass
                            ? activeNode.choices.filter(choice => {
                                // Match subclass-1 -> power, subclass-2 -> wisdom, subclass-3 -> balance
                                if (stats.selectedSubclass === 'subclass-1') return choice.id.endsWith('-power');
                                if (stats.selectedSubclass === 'subclass-2') return choice.id.endsWith('-wisdom');
                                if (stats.selectedSubclass === 'subclass-3') return choice.id.endsWith('-balance');
                                return true;
                              })
                            : activeNode.choices
                    }
                    onSelect={handleChoiceSelect}
                    onClose={() => setActiveNodeId(null)}
                />
            )}

            {/* Node Editor - Outside zoom/pan transform */}
            {editingNodeId && isEditMode && (
                <NodeEditor
                    node={nodes.find(n => n.id === editingNodeId)!}
                    onSave={handleNodeUpdate}
                    onClose={() => setEditingNodeId(null)}
                />
            )}

            {/* Custom Names Manager - Outside zoom/pan transform */}
            <CustomNamesManager
                isOpen={isCustomNamesManagerOpen}
                onClose={() => setIsCustomNamesManagerOpen(false)}
            />

            {/* Edit Mode Toggle Button */}
            <button
                className={`edit-mode-toggle ${isEditMode ? 'active' : ''}`}
                onClick={() => setIsEditMode(!isEditMode)}
                title={isEditMode ? 'Exit Edit Mode' : 'Enter Edit Mode'}
            >
                {isEditMode ? '🔒 Play Mode' : '✏️ Edit Mode'}
            </button>

            {/* Custom Names Manager Button (only visible in Edit Mode) */}
            {isEditMode && (
                <>
                    <button
                        className="custom-names-button"
                        onClick={() => setIsCustomNamesManagerOpen(true)}
                        title="Manage Custom Names"
                    >
                        📝 Custom Names
                    </button>

                    <button
                        className="export-production-button"
                        onClick={async () => {
                            const success = await copyProductionExport();
                            if (success) {
                                alert('✅ Production export copied to clipboard!\n\nThis export includes all your custom changes formatted for integration into the live app.');
                            } else {
                                alert('❌ Failed to copy. Check console for details.');
                            }
                        }}
                        title="Export overrides for production integration"
                        style={{
                            position: 'fixed',
                            top: '20px',
                            right: '340px',
                            padding: '10px 20px',
                            background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.4)',
                            zIndex: 1000,
                            transition: 'all 0.3s'
                        }}
                    >
                        📦 Export for Production
                    </button>
                </>
            )}

            {/* Class Selector */}
            <ClassSelector
                selectedClassId={selectedClassId}
                onSelectClass={setSelectedClassId}
            />

            {/* Stats Panel */}
            <StatsPanel
                pointsSpent={stats.pointsSpent}
                maxPoints={stats.maxPoints}
                statPointsByBranch={stats.statPointsByBranch}
                onMaxPointsChange={handleMaxPointsChange}
                talentPointsSpent={stats.talentPointsSpent}
                availableTalentPoints={stats.availableTalentPoints}
                maxTalentPoints={stats.maxTalentPoints}
                onRandomAssign={handleRandomAssign}
                onResetSkillPoints={handleResetSkillPoints}
                onResetTalentPoints={handleResetTalentPoints}
            />

            {/* Victory Star - plays when all skill points are spent */}
            <VictoryStar isAtMaxBudget={stats.isAtMaxBudget} />
        </div>
    );
};

export default SkillTree;
