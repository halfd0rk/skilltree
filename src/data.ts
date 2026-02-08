import type { SkillConnection, SkillChoice, SkillNodeData } from './types';
import { getClassById, defaultClassId } from './classData';
import { getRuneMapping } from './nodeIconMappings';
import { getNodeDescription, defaultSubclasses, defaultTalentNames } from './nodeDescriptions';

// Helper to generate choice pairs
const generateChoices = (idPrefix: string, type: string, color: string): [SkillChoice, SkillChoice] => {
    return [
        {
            id: `${idPrefix}-a`,
            name: `${type} Power A`,
            description: 'Increases power by 10%.',
            icon: '⚡',
            color: color
        },
        {
            id: `${idPrefix}-b`,
            name: `${type} Utility B`,
            description: 'Reduces cooldowns by 5%.',
            icon: '🛡️',
            color: color
        }
    ];
};

export const generateSkillTreeData = (classId?: string) => {
    const classDef = getClassById(classId || defaultClassId);
    const nodes: SkillNodeData[] = [];
    const connections: SkillConnection[] = [];

    const centerX = 800;
    const centerY = 600;

    // Cost progression: [1, 2, 2, 3]
    const getCostForDepth = (depth: number): number => {
        const costs = [0, 1, 2, 2, 3];
        return costs[depth] || 3;
    };

    const centerId = 'class';

    // Class node starts with basic choice, will unlock subclass choices at 10 points spent
    // Use class-specific subclasses if available
    const fallbackSubclasses: [SkillChoice, SkillChoice, SkillChoice] = [
        { id: 'subclass-1', ...defaultSubclasses[0] },
        { id: 'subclass-2', ...defaultSubclasses[1] },
        { id: 'subclass-3', ...defaultSubclasses[2] },
    ];
    const subclassChoices = classDef ? classDef.subclasses : fallbackSubclasses;

    const classNode: SkillNodeData = {
        id: centerId,
        position: { x: centerX, y: centerY },
        status: 'unlocked',
        choices: [
            {
                id: 'class-base',
                name: classDef ? classDef.name : 'Class',
                description: classDef ? classDef.description : 'Your starting point. Spend 10 skill points to choose a subclass.',
                icon: classDef ? classDef.icon : '🧙‍♂️',
                color: classDef ? classDef.color : '#fff'
            }
        ],
        selectedChoiceId: 'class-base',
        cost: 0,
        depth: 0,
    };
    nodes.push(classNode);

    // Use class-specific branches if available
    // Rune icons: uruz (Strength), ansuz (Signals), ehwaz (Movement), kano (Opening), algiz (Protection), eibwaz (Defense)
    const defaultBranches = [
        { name: 'Strength', shortName: 'str', color: '#ff6b35', angle: 0, icon: 'rune:uruz' },
        { name: 'Intellect', shortName: 'int', color: '#00d9ff', angle: 60, icon: 'rune:ansuz' },
        { name: 'Dexterity', shortName: 'dex', color: '#39ff14', angle: 120, icon: 'rune:ehwaz' },
        { name: 'Wisdom', shortName: 'wis', color: '#ff10f0', angle: 180, icon: 'rune:kano' },
        { name: 'Presence', shortName: 'pre', color: '#9d4edd', angle: 240, icon: 'rune:algiz' },
        { name: 'Toughness', shortName: 'tou', color: '#ffd60a', angle: 300, icon: 'rune:eibwaz' },
    ];
    const branches = classDef ? classDef.branches : defaultBranches;

    const nodeDist = 150;
    const branchNodeIds: string[][] = [];

    // Create main branch nodes with symmetrical positioning (no randomness)
    branches.forEach((branch) => {
        let prevNodeId = centerId;
        const branchNodes: string[] = [];

        for (let i = 1; i <= 4; i++) {
            const nodeId = `${branch.shortName}-${i}`;
            const angleRad = (branch.angle * Math.PI) / 180;
            const dist = i * nodeDist;

            const x = centerX + Math.cos(angleRad) * dist;
            const y = centerY + Math.sin(angleRad) * dist;

            // Depth 1 (50% scale) gets single choice, all others get two choices
            const choices = (i === 1)
                ? [generateChoices(nodeId, branch.name, branch.color)[0]]
                : generateChoices(nodeId, branch.name, branch.color);

            const node: SkillNodeData = {
                id: nodeId,
                position: { x, y },
                status: i === 1 ? 'available' : 'locked',
                selectedChoiceId: null,
                choices: choices,
                cost: getCostForDepth(i),
                depth: i,
            };

            // Update icons, names, and descriptions for branch nodes
            const descMapping = getNodeDescription(nodeId, classId || defaultClassId);
            const runeMapping = getRuneMapping(nodeId);
            if (descMapping && node.cost >= 2) {
                // Use ability icons + descriptions for 2+ cost nodes
                node.choices[0].icon = descMapping.choiceA;
                node.choices[0].name = descMapping.nameA;
                node.choices[0].description = descMapping.descriptionA;
                if (node.choices.length === 2) {
                    node.choices[1].icon = descMapping.choiceB;
                    node.choices[1].name = descMapping.nameB;
                    node.choices[1].description = descMapping.descriptionB;
                }
            } else if (runeMapping) {
                // Use rune icons from mappings for 1-cost nodes
                const runeIcon = `rune:${runeMapping.rune}`;
                node.choices[0].icon = runeIcon;
                if (node.choices.length === 2) {
                    node.choices[1].icon = runeIcon;
                }
            } else {
                // Fallback to branch icon
                node.choices[0].icon = branch.icon;
                if (node.choices.length === 2) {
                    node.choices[1].icon = branch.icon;
                }
            }

            nodes.push(node);
            branchNodes.push(nodeId);

            connections.push({
                id: `conn-${prevNodeId}-${nodeId}`,
                fromNodeId: prevNodeId,
                toNodeId: nodeId
            });

            prevNodeId = nodeId;
        }

        branchNodeIds.push(branchNodes);
    });

    // Add 1-cost gateway nodes (50% scale) halfway between tier-1 and tier-2
    // These will connect to the hybrid nodes at tier-3
    for (let i = 0; i < branches.length; i++) {
        const nextBranch = (i + 1) % branches.length;
        const currentBranch = branches[i];
        const nextBranchData = branches[nextBranch];
        const angle1 = currentBranch.angle;
        const angle2 = nextBranchData.angle;

        // Calculate the midpoint angle between two branches
        let midAngle = (angle1 + angle2) / 2;
        // Handle wraparound for the angle between Toughness (300°) and Strength (0°)
        if (angle2 < angle1) {
            midAngle = (angle1 + angle2 + 360) / 2;
            if (midAngle >= 360) midAngle -= 360;
        }

        const midAngleRad = midAngle * Math.PI / 180;
        const tier1MidNodeId = `${currentBranch.shortName}_${nextBranchData.shortName}-1`;
        const dist = 1.5 * nodeDist; // Halfway between tier-1 and tier-2
        const midX = centerX + Math.cos(midAngleRad) * dist;
        const midY = centerY + Math.sin(midAngleRad) * dist;

        const tier1MidNode: SkillNodeData = {
            id: tier1MidNodeId,
            position: { x: midX, y: midY },
            status: 'locked',
            selectedChoiceId: null,
            choices: [generateChoices(tier1MidNodeId, 'Gateway', '#7b68ee')[0]], // Single choice
            cost: 1,
            depth: 1.5,
        };
        // Use rune from mappings for gateway nodes
        const gatewayRuneMapping = getRuneMapping(tier1MidNodeId);
        tier1MidNode.choices[0].icon = gatewayRuneMapping ? `rune:${gatewayRuneMapping.rune}` : 'rune:gebo';
        tier1MidNode.choices[0].name = 'Gateway';
        tier1MidNode.choices[0].description = 'Opens path to hybrid nodes.';

        nodes.push(tier1MidNode);

        // Connect to both adjacent tier-1 nodes
        const branch1Tier1Node = branchNodeIds[i][0]; // First node (tier-1) of branch i
        const branch2Tier1Node = branchNodeIds[nextBranch][0]; // First node (tier-1) of next branch

        connections.push({
            id: `conn-${branch1Tier1Node}-${tier1MidNodeId}`,
            fromNodeId: branch1Tier1Node,
            toNodeId: tier1MidNodeId
        });
        connections.push({
            id: `conn-${branch2Tier1Node}-${tier1MidNodeId}`,
            fromNodeId: branch2Tier1Node,
            toNodeId: tier1MidNodeId
        });
    }

    // Add 75% scale hybrid nodes (2 point cost) between tier-3 nodes
    // Position them between adjacent branches at tier-3 depth
    for (let i = 0; i < branches.length; i++) {
        const nextBranch = (i + 1) % branches.length;
        const currentBranch = branches[i];
        const nextBranchData = branches[nextBranch];
        const angle1 = currentBranch.angle;
        const angle2 = nextBranchData.angle;

        // Calculate the midpoint angle between two branches
        let midAngle = (angle1 + angle2) / 2;
        // Handle wraparound for the angle between Toughness (300°) and Strength (0°)
        if (angle2 < angle1) {
            midAngle = (angle1 + angle2 + 360) / 2;
            if (midAngle >= 360) midAngle -= 360;
        }

        const midAngleRad = midAngle * Math.PI / 180;
        const hybridNodeId1 = `${currentBranch.shortName}_${nextBranchData.shortName}-2`;
        // Note: Can add more hybrid nodes in future with -3, -4, etc.
        const dist = 3 * nodeDist; // Same depth as tier-3 nodes
        const midX = centerX + Math.cos(midAngleRad) * dist;
        const midY = centerY + Math.sin(midAngleRad) * dist;

        // Create first hybrid node
        const hybridNode1: SkillNodeData = {
            id: hybridNodeId1,
            position: { x: midX, y: midY },
            status: 'locked',
            selectedChoiceId: null,
            choices: [generateChoices(hybridNodeId1, 'Hybrid', '#9370db')[0]], // Single choice
            cost: 1,
            depth: 3.1, // Use 3.1 to distinguish from tier-3 nodes for scaling
        };
        // Use rune from mappings for hybrid nodes
        const hybridRuneMapping = getRuneMapping(hybridNodeId1);
        hybridNode1.choices[0].icon = hybridRuneMapping ? `rune:${hybridRuneMapping.rune}` : 'rune:inguz';
        hybridNode1.choices[0].name = 'Hybrid Node';
        hybridNode1.choices[0].description = 'Blends attributes from adjacent paths.';

        nodes.push(hybridNode1);

        // Connect from the tier-1 gateway node to this hybrid node
        const tier1MidNodeId = `${currentBranch.shortName}_${nextBranchData.shortName}-1`;
        connections.push({
            id: `conn-${tier1MidNodeId}-${hybridNodeId1}`,
            fromNodeId: tier1MidNodeId,
            toNodeId: hybridNodeId1
        });

        // Bidirectional connections: hybrid node can unlock tier-3 nodes and vice versa
        const branch1Tier3Node = branchNodeIds[i][2]; // Third node (tier-3) of branch i
        const branch2Tier3Node = branchNodeIds[nextBranch][2]; // Third node (tier-3) of next branch

        // Tier-3 nodes can unlock hybrid node
        connections.push({
            id: `conn-${branch1Tier3Node}-${hybridNodeId1}`,
            fromNodeId: branch1Tier3Node,
            toNodeId: hybridNodeId1
        });
        connections.push({
            id: `conn-${branch2Tier3Node}-${hybridNodeId1}`,
            fromNodeId: branch2Tier3Node,
            toNodeId: hybridNodeId1
        });

        // Hybrid node can unlock tier-3 nodes (allowing path switching)
        connections.push({
            id: `conn-${hybridNodeId1}-${branch1Tier3Node}`,
            fromNodeId: hybridNodeId1,
            toNodeId: branch1Tier3Node
        });
        connections.push({
            id: `conn-${hybridNodeId1}-${branch2Tier3Node}`,
            fromNodeId: hybridNodeId1,
            toNodeId: branch2Tier3Node
        });
    }

    // Talent names for each position (6 talents total)
    // Use class-specific talents if available (defaultTalentNames imported from nodeDescriptions)

    // Add "Talent" nodes (Depth 0.5, Scale 125%)
    // Positioned between branches (offset by 30 degrees) at increased distance
    // These cost 1 talent point each (not skill points)
    // Each talent has 3 choices, one for each subclass
    for (let i = 0; i < branches.length; i++) {
        const branch = branches[i];
        // Offset angle by 30 degrees to place between branches
        const angle = branch.angle + 30;
        const angleRad = (angle * Math.PI) / 180;

        // Increased distance from center to give more padding
        const innerDist = 100;

        const x = centerX + Math.cos(angleRad) * innerDist;
        const y = centerY + Math.sin(angleRad) * innerDist;

        const talentNodeId = `talent-${i + 1}`;

        // Get talent data from class definition or use defaults
        const talentDef = classDef?.talents[i];
        const talentName = talentDef?.name || defaultTalentNames[i];

        // Create 3 choices for each talent, one per subclass
        // Use class-specific subclass icons/colors
        const talentChoices: SkillChoice[] = [
            {
                id: `${talentNodeId}-power`,
                name: `${talentName}: ${classDef?.subclasses[0]?.name?.split(' ').pop() || 'Power'}`,
                description: talentDef?.powerDescription || `Channel ${talentName.toLowerCase()} through raw power and might.`,
                icon: classDef?.subclasses[0]?.icon || '⚡',
                color: classDef?.subclasses[0]?.color || '#ffaa00'
            },
            {
                id: `${talentNodeId}-wisdom`,
                name: `${talentName}: ${classDef?.subclasses[1]?.name?.split(' ').pop() || 'Wisdom'}`,
                description: talentDef?.wisdomDescription || `Master ${talentName.toLowerCase()} through mystical knowledge.`,
                icon: classDef?.subclasses[1]?.icon || '🔮',
                color: classDef?.subclasses[1]?.color || '#aa00ff'
            },
            {
                id: `${talentNodeId}-balance`,
                name: `${talentName}: ${classDef?.subclasses[2]?.name?.split(' ').pop() || 'Balance'}`,
                description: talentDef?.balanceDescription || `Perfect ${talentName.toLowerCase()} through harmonious balance.`,
                icon: classDef?.subclasses[2]?.icon || '⚖️',
                color: classDef?.subclasses[2]?.color || '#00aaff'
            }
        ];

        const talentNode: SkillNodeData = {
            id: talentNodeId,
            position: { x, y },
            status: 'locked',
            selectedChoiceId: null,
            choices: talentChoices,
            cost: 1, // Costs 1 talent point (handled separately from skill points)
            depth: 0.5,
        };

        nodes.push(talentNode);

        // Connect directly to class node
        connections.push({
            id: `conn-class-${talentNodeId}`,
            fromNodeId: centerId,
            toNodeId: talentNodeId
        });
    }

    return { nodes, connections, subclassChoices };
};

// Export subclass choices for access by SkillTree component
export const getSubclassChoices = (classId?: string): [SkillChoice, SkillChoice, SkillChoice] => {
    const classDef = getClassById(classId || defaultClassId);
    if (classDef) {
        return classDef.subclasses;
    }
    return [
        { id: 'subclass-1', ...defaultSubclasses[0] },
        { id: 'subclass-2', ...defaultSubclasses[1] },
        { id: 'subclass-3', ...defaultSubclasses[2] },
    ];
};
