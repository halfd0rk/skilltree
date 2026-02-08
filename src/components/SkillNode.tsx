import React, { useMemo, useState, useRef, useCallback } from 'react';
import type { SkillNodeData } from '../types';
import RuneIcon, { isRuneIcon, getRuneName, type RuneVariant } from './RuneIcon';
import './SkillNode.css';

// Helper to check if icon is an image path
const isImagePath = (icon: string): boolean => {
    return icon.startsWith('/') || icon.startsWith('data:') || icon.startsWith('http');
};

// Helper to render an icon (emoji, image path, or rune)
// variant: 'gray' for locked/available, 'yellow' for unlocked
// inlineWithText: true for tooltip icons that should scale with text
const renderIcon = (icon: string, name: string, size?: number, variant: RuneVariant = 'yellow', inlineWithText: boolean = false) => {
    // Handle data URLs and image paths (including ability icons)
    if (isImagePath(icon)) {
        // For inline tooltip icons, use em-based sizing to scale with text
        if (inlineWithText) {
            return (
                <img
                    src={icon}
                    alt={name}
                    className="tooltip-inline-icon"
                    style={{
                        height: '1.1em',
                        width: 'auto',
                        maxWidth: '1.5em',
                        objectFit: 'contain',
                        verticalAlign: 'middle',
                    }}
                />
            );
        }
        return (
            <img
                src={icon}
                alt={name}
                className="node-icon-image"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                }}
            />
        );
    }
    if (isRuneIcon(icon)) {
        return <RuneIcon rune={getRuneName(icon)} size={size} variant={variant} />;
    }
    return icon;
};

interface SkillNodeProps {
    data: SkillNodeData;
    onClick: (id: string) => void;
    onRightClick: (id: string) => void;
    isAtMaxBudget?: boolean;
    canChooseSubclass?: boolean;
    hasSubclass?: boolean;
    selectedSubclass?: string | null;
    isEditMode?: boolean;
}

const SkillNode: React.FC<SkillNodeProps> = ({ data, onClick, onRightClick, isAtMaxBudget = false, canChooseSubclass = false, hasSubclass = false, selectedSubclass = null, isEditMode = false }) => {
    const selectedChoice = useMemo(() => {
        if (!data.selectedChoiceId) return null;
        return data.choices.find(c => c.id === data.selectedChoiceId);
    }, [data.selectedChoiceId, data.choices]);

    // Check if this is a talent node
    const isTalentNode = data.id.startsWith('talent-');

    // Get the filtered talent choice based on selected subclass (for tooltip display)
    const filteredTalentChoice = useMemo(() => {
        if (!isTalentNode || !selectedSubclass) return null;
        // Match subclass-1 -> power, subclass-2 -> wisdom, subclass-3 -> balance
        if (selectedSubclass === 'subclass-1') return data.choices.find(c => c.id.endsWith('-power'));
        if (selectedSubclass === 'subclass-2') return data.choices.find(c => c.id.endsWith('-wisdom'));
        if (selectedSubclass === 'subclass-3') return data.choices.find(c => c.id.endsWith('-balance'));
        return null;
    }, [isTalentNode, selectedSubclass, data.choices]);

    // Calculate stat bonuses from node ID
    const statBonuses = useMemo(() => {
        const shortNameToStat: Record<string, { name: string; acronym: string; color: string }> = {
            'str': { name: 'Strength', acronym: 'STR', color: '#ff6b35' },
            'int': { name: 'Intellect', acronym: 'INT', color: '#00d9ff' },
            'dex': { name: 'Dexterity', acronym: 'DEX', color: '#39ff14' },
            'wis': { name: 'Wisdom', acronym: 'WIS', color: '#ff10f0' },
            'pre': { name: 'Presence', acronym: 'PRE', color: '#9d4edd' },
            'tou': { name: 'Toughness', acronym: 'TOU', color: '#ffd60a' },
        };

        const bonuses: { name: string; acronym: string; value: number; color: string }[] = [];
        let isHybrid = false;

        // Check for main branch nodes (e.g., str-1, int-2, dex-3, wis-4)
        const mainBranchMatch = data.id.match(/^(str|int|dex|wis|pre|tou)-(\d+)$/);
        if (mainBranchMatch) {
            const [, shortName, tierStr] = mainBranchMatch;
            const tier = parseInt(tierStr, 10);
            const stat = shortNameToStat[shortName];
            if (stat) {
                bonuses.push({ name: stat.name, acronym: stat.acronym, value: tier, color: stat.color });
            }
            return { bonuses, isHybrid };
        }

        // Check for hybrid/gateway nodes (e.g., str_int-1, str_int-2)
        const hybridMatch = data.id.match(/^(str|int|dex|wis|pre|tou)_(str|int|dex|wis|pre|tou)-(\d+)$/);
        if (hybridMatch) {
            const [, shortName1, shortName2, tierStr] = hybridMatch;
            const tier = parseInt(tierStr, 10);
            const stat1 = shortNameToStat[shortName1];
            const stat2 = shortNameToStat[shortName2];
            isHybrid = true;
            if (stat1) {
                bonuses.push({ name: stat1.name, acronym: stat1.acronym, value: tier, color: stat1.color });
            }
            if (stat2) {
                bonuses.push({ name: stat2.name, acronym: stat2.acronym, value: tier, color: stat2.color });
            }
        }

        return { bonuses, isHybrid };
    }, [data.id]);

    // Calculate scale based on depth
    // Talent nodes (depth 0.5) are same size as tier-1 until subclass is chosen
    const getScaleForDepth = (depth: number): number => {
        if (depth === 0) return 2.0;    // Center player: 200% scale
        if (depth === 0.5) {
            // Inner Circle talents: same as tier-1 (0.5) until subclass chosen, then larger (0.95)
            return hasSubclass ? 0.95 : 0.5;
        }
        if (depth === 1) return 0.5;    // 1st tier: 50% scale
        if (depth === 1.5) return 0.75; // Gateway nodes between tier-1 and tier-2: 75% scale
        if (depth === 2) return 1.0;    // 2nd tier: 100% scale
        if (depth === 3) return 1.0;    // 3rd tier: 100% scale (matches tier-2)
        if (depth === 3.1) return 0.75; // Hybrid nodes at tier-3: 75% scale
        if (depth === 4) return 1.5;    // 4th tier: 150% scale
        return 1.0;  // Default
    };

    const scale = getScaleForDepth(data.depth);

    // Check if this is a 1-cost rune-only node (no hexagon, just the rune sprite)
    const isRuneOnlyNode = useMemo(() => {
        if (data.cost !== 1) return false;
        // Check if first choice has a rune icon
        const firstChoice = data.choices[0];
        return firstChoice && isRuneIcon(firstChoice.icon);
    }, [data.cost, data.choices]);

    // Calculate rune size based on old node size (70px * scale)
    const getRuneSizeForDepth = (depth: number): number => {
        if (depth === 1) return 35;      // 70 * 0.5
        if (depth === 1.5) return 52;    // 70 * 0.75
        if (depth === 3.1) return 52;    // 70 * 0.75
        return 35; // default
    };

    const runeSize = isRuneOnlyNode ? getRuneSizeForDepth(data.depth) : undefined;

    const style = {
        left: data.position.x,
        top: data.position.y,
        '--node-color': selectedChoice?.color || data.choices[0]?.color || 'var(--text-secondary)',
        '--node-scale': scale,
        // For rune-only nodes, set the size to match the rune
        ...(isRuneOnlyNode && runeSize ? {
            width: `${runeSize}px`,
            height: `${runeSize}px`,
        } : {})
    } as React.CSSProperties;

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        // In edit mode, allow clicking any node (including locked)
        if (data.status === 'locked' && !isEditMode) return;
        onClick(data.id);
    };

    const handleRightClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onRightClick(data.id);
    };

    // Determine if this is the class node that needs subclass selection
    const isClassNode = data.id === 'class';
    const needsSubclassChoice = isClassNode && canChooseSubclass && !hasSubclass;
    const canChangeSubclass = isClassNode && hasSubclass;

    // Tooltip positioning: below node in upper 40%, above in lower 60%
    const [tooltipBelow, setTooltipBelow] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const handleMouseEnter = useCallback(() => {
        if (wrapperRef.current) {
            const rect = wrapperRef.current.getBoundingClientRect();
            const nodeCenterY = rect.top + rect.height / 2;
            const viewportHeight = window.innerHeight;
            // If node is in the upper 40% of viewport, show tooltip below
            setTooltipBelow(nodeCenterY < viewportHeight * 0.4);
        }
    }, []);

    // Check if this node should be treated as "budget locked" (available but max budget reached)
    // This applies to skill nodes (not talents) when at max budget
    const isBudgetLocked = isAtMaxBudget && data.status === 'available' && !isTalentNode;

    // Determine the effective status for styling
    // Budget-locked nodes should appear locked
    const effectiveStatus = isBudgetLocked ? 'locked' : data.status;

    // Add special classes for class node subclass selection
    let classNames = `skill-node-wrapper ${effectiveStatus}`;
    if (isBudgetLocked) {
        classNames += ' budget-locked';
    }
    if (needsSubclassChoice) {
        classNames += ' subclass-prompt';
    }
    if (canChangeSubclass) {
        classNames += ' can-change-subclass';
    }
    if (isRuneOnlyNode) {
        classNames += ' rune-only-node';
    }
    if (tooltipBelow) {
        classNames += ' tooltip-below';
    }

    return (
        <div
            ref={wrapperRef}
            className={classNames}
            style={style}
            onClick={handleClick}
            onContextMenu={handleRightClick}
            onMouseEnter={handleMouseEnter}
        >
            <div className="skill-node">
                <span className="node-icon">
                    {data.status === 'unlocked' && selectedChoice ? (
                        renderIcon(selectedChoice.icon, selectedChoice.name, runeSize, 'yellow')
                    ) : data.status === 'available' && !isBudgetLocked ? (
                        data.choices.length === 1 ? (
                            renderIcon(data.choices[0].icon, data.choices[0].name, runeSize, 'gray')
                        ) : '?'
                    ) : (isRuneOnlyNode ? renderIcon(data.choices[0].icon, data.choices[0].name, runeSize, 'gray') : '🔒')}
                </span>
            </div>

            {/* "Choose a Subclass" label for class node */}
            {needsSubclassChoice && (
                <div className="subclass-label">Choose a Subclass</div>
            )}

            {/* Cost badge for available nodes (hide when budget-locked) */}
            {data.status === 'available' && data.cost > 0 && !isBudgetLocked && (
                <div className={`node-cost${isTalentNode ? ' talent-cost' : ''}`}>{data.cost}</div>
            )}

            {/* Tooltip for available nodes (including budget-locked which are technically available) */}
            {data.status === 'available' && (
                <div className="tooltip-container">
                    {/* Stat bonus tooltip - positioned above main tooltip */}
                    {statBonuses.bonuses.length > 0 && (
                        <div className="stat-tooltip">
                            {statBonuses.isHybrid ? (
                                <span className="hybrid-stats">
                                    {statBonuses.bonuses.map((bonus, idx) => (
                                        <span key={bonus.acronym}>
                                            <span style={{ color: bonus.color }}>{bonus.acronym} +{bonus.value}</span>
                                            {idx < statBonuses.bonuses.length - 1 && <span className="stat-separator"> </span>}
                                        </span>
                                    ))}
                                </span>
                            ) : (
                                <span style={{ color: statBonuses.bonuses[0].color }}>
                                    {statBonuses.bonuses[0].acronym} +{statBonuses.bonuses[0].value}
                                </span>
                            )}
                        </div>
                    )}
                    <div className="node-tooltip main-tooltip">
                        {isTalentNode && !selectedSubclass ? (
                            <strong style={{ color: '#888' }}>Choose a subclass first</strong>
                        ) : isTalentNode && filteredTalentChoice ? (
                            <>
                                <strong>{filteredTalentChoice.name}</strong>
                                <div style={{ fontSize: '0.8em', color: '#ccc' }}>{filteredTalentChoice.description}</div>
                            </>
                        ) : data.choices.length === 1 ? (
                            <>
                                <strong>{data.choices[0].name}</strong>
                                <div style={{ fontSize: '0.8em', color: '#ccc' }}>{data.choices[0].description}</div>
                            </>
                        ) : (
                            <>
                                <strong>Choose One:</strong>
                                <div style={{ marginTop: '4px' }}>
                                    {data.choices.map((choice, idx) => (
                                        <div key={choice.id} style={{ marginBottom: idx < data.choices.length - 1 ? '8px' : '0' }}>
                                            <div style={{ fontSize: '0.85em', display: 'flex', alignItems: 'center', gap: '4px' }}>{renderIcon(choice.icon, choice.name, 16, 'gray', true)} {choice.name}</div>
                                            <div style={{ fontSize: '0.75em', color: '#ccc' }}>{choice.description}</div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                        {!isBudgetLocked && (
                            <div style={{ fontSize: '0.8em', color: isTalentNode ? '#ffd700' : '#4dff88', marginTop: '4px' }}>
                                Cost: {data.cost} {isTalentNode ? 'talent point' : (data.cost === 1 ? 'point' : 'points')}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Tooltip for unlocked nodes */}
            {data.status === 'unlocked' && selectedChoice && (
                <div className="tooltip-container">
                    {/* Stat bonus tooltip - positioned above main tooltip */}
                    {statBonuses.bonuses.length > 0 && (
                        <div className="stat-tooltip">
                            {statBonuses.isHybrid ? (
                                <span className="hybrid-stats">
                                    {statBonuses.bonuses.map((bonus, idx) => (
                                        <span key={bonus.acronym}>
                                            <span style={{ color: bonus.color }}>{bonus.acronym} +{bonus.value}</span>
                                            {idx < statBonuses.bonuses.length - 1 && <span className="stat-separator"> </span>}
                                        </span>
                                    ))}
                                </span>
                            ) : (
                                <span style={{ color: statBonuses.bonuses[0].color }}>
                                    {statBonuses.bonuses[0].acronym} +{statBonuses.bonuses[0].value}
                                </span>
                            )}
                        </div>
                    )}
                    <div className="node-tooltip main-tooltip">
                        <strong>{selectedChoice.name}</strong>
                        <div style={{ fontSize: '0.8em', color: '#ccc' }}>{selectedChoice.description}</div>
                        <div style={{ fontSize: '0.75em', color: '#4dff88', marginTop: '4px' }}>
                            Cost: {data.cost} {data.cost === 1 ? 'point' : 'points'}
                        </div>
                        {data.id !== 'class' && (
                            <div style={{ fontSize: '0.75em', color: '#888', marginTop: '4px' }}>
                                Right-click to reset
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Tooltip for locked nodes - show all available choices */}
            {data.status === 'locked' && (
                <div className="tooltip-container">
                    {/* Stat bonus tooltip - positioned above main tooltip */}
                    {statBonuses.bonuses.length > 0 && (
                        <div className="stat-tooltip">
                            {statBonuses.isHybrid ? (
                                <span className="hybrid-stats">
                                    {statBonuses.bonuses.map((bonus, idx) => (
                                        <span key={bonus.acronym}>
                                            <span style={{ color: bonus.color }}>{bonus.acronym} +{bonus.value}</span>
                                            {idx < statBonuses.bonuses.length - 1 && <span className="stat-separator"> </span>}
                                        </span>
                                    ))}
                                </span>
                            ) : (
                                <span style={{ color: statBonuses.bonuses[0].color }}>
                                    {statBonuses.bonuses[0].acronym} +{statBonuses.bonuses[0].value}
                                </span>
                            )}
                        </div>
                    )}
                    <div className="node-tooltip main-tooltip">
                        <strong style={{ color: '#888' }}>Locked</strong>
                        {isTalentNode && !selectedSubclass ? (
                            <div style={{ fontSize: '0.8em', color: '#666', marginTop: '4px' }}>Choose a subclass first</div>
                        ) : isTalentNode && filteredTalentChoice ? (
                            <>
                                <div style={{ fontSize: '0.85em', marginTop: '4px' }}>{filteredTalentChoice.name}</div>
                                <div style={{ fontSize: '0.8em', color: '#888' }}>{filteredTalentChoice.description}</div>
                            </>
                        ) : data.choices.length === 1 ? (
                            <>
                                <div style={{ fontSize: '0.85em', marginTop: '4px' }}>{data.choices[0].name}</div>
                                <div style={{ fontSize: '0.8em', color: '#888' }}>{data.choices[0].description}</div>
                            </>
                        ) : (
                            <div style={{ marginTop: '4px' }}>
                                {data.choices.map((choice, idx) => (
                                    <div key={choice.id} style={{ marginBottom: idx < data.choices.length - 1 ? '8px' : '0' }}>
                                        <div style={{ fontSize: '0.85em', display: 'flex', alignItems: 'center', gap: '4px' }}>{renderIcon(choice.icon, choice.name, 16, 'gray', true)} {choice.name}</div>
                                        <div style={{ fontSize: '0.75em', color: '#888' }}>{choice.description}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <div style={{ fontSize: '0.75em', color: isTalentNode ? '#ffd700' : '#4dff88', marginTop: '4px' }}>
                            Cost: {data.cost} {isTalentNode ? 'talent point' : (data.cost === 1 ? 'point' : 'points')}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillNode;
