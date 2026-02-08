import React, { useState } from 'react';
import './StatsPanel.css';

interface StatsPanelProps {
    pointsSpent: number;
    maxPoints: number;
    statPointsByBranch: Record<string, number>;
    onMaxPointsChange?: (newMax: number) => void;
    talentPointsSpent: number;
    availableTalentPoints: number;
    maxTalentPoints: number;
    onRandomAssign?: () => void;
    onResetSkillPoints?: () => void;
    onResetTalentPoints?: () => void;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ pointsSpent, maxPoints, statPointsByBranch, onMaxPointsChange, talentPointsSpent, availableTalentPoints, maxTalentPoints, onRandomAssign, onResetSkillPoints, onResetTalentPoints }) => {
    const [isEditingMax, setIsEditingMax] = useState(false);
    const [editValue, setEditValue] = useState(maxPoints.toString());
    const [isExpanded, setIsExpanded] = useState(false);

    const handleMaxClick = () => {
        if (onMaxPointsChange) {
            setEditValue(maxPoints.toString());
            setIsEditingMax(true);
        }
    };

    const toggleExpanded = () => {
        setIsExpanded(!isExpanded);
    };

    const handleMaxBlur = () => {
        const newMax = parseInt(editValue, 10);
        if (!isNaN(newMax) && newMax > 0 && onMaxPointsChange) {
            onMaxPointsChange(newMax);
        } else {
            setEditValue(maxPoints.toString());
        }
        setIsEditingMax(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleMaxBlur();
        } else if (e.key === 'Escape') {
            setEditValue(maxPoints.toString());
            setIsEditingMax(false);
        }
    };

    // Calculate bar fill percentages
    const skillBarPercent = maxPoints > 0 ? Math.min((pointsSpent / maxPoints) * 100, 100) : 0;
    const talentBarPercent = availableTalentPoints > 0 ? Math.min((talentPointsSpent / availableTalentPoints) * 100, 100) : 0;

    return (
        <div className={`stats-panel ${isExpanded ? 'expanded' : 'minimized'}`}>
            <div className="stats-header" onClick={toggleExpanded} style={{ cursor: 'pointer' }}>
                <h2>
                    Skill Points
                    <span className="expand-icon">{isExpanded ? '▼' : '▲'}</span>
                </h2>
                <div className="points-row">
                    <div className="points-display">
                        {onResetSkillPoints && pointsSpent > 0 && (
                            <button
                                className="reset-button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onResetSkillPoints();
                                }}
                                title="Reset all skill points"
                            >
                                ↩️
                            </button>
                        )}
                        <span className="points-spent">{pointsSpent}</span>
                        <span className="points-separator">/</span>
                        {isEditingMax ? (
                            <input
                                type="number"
                                className="points-max-input"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={handleMaxBlur}
                                onKeyDown={handleKeyDown}
                                onClick={(e) => e.stopPropagation()}
                                autoFocus
                                min="1"
                            />
                        ) : (
                            <span
                                className={`points-max ${onMaxPointsChange ? 'editable' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleMaxClick();
                                }}
                                title={onMaxPointsChange ? 'Click to edit' : ''}
                            >
                                {maxPoints}
                            </span>
                        )}
                    </div>
                    {onRandomAssign && (
                        <button
                            className="random-assign-button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onRandomAssign();
                            }}
                            title="Randomly assign all skill points"
                        >
                            🎲
                        </button>
                    )}
                </div>
                {/* Dynamic skill points bar */}
                <div className="points-bar-wrapper">
                    <div className="points-bar-bg" />
                    <div
                        className="points-bar-fill"
                        style={{ width: `${skillBarPercent}%` }}
                    />
                    <div className="points-bar-frame" />
                </div>
            </div>

            {/* Talent Points Display */}
            <div className="talent-points-section">
                <h3>Talent Points</h3>
                <div className="talent-points-display">
                    {onResetTalentPoints && talentPointsSpent > 0 && (
                        <button
                            className="reset-button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onResetTalentPoints();
                            }}
                            title="Reset all talent points"
                        >
                            ↩️
                        </button>
                    )}
                    <span className={`talent-points-spent ${availableTalentPoints > talentPointsSpent ? 'has-available' : ''}`}>
                        {talentPointsSpent}
                    </span>
                    <span className="points-separator">/</span>
                    <span className="talent-points-available">{availableTalentPoints}</span>
                </div>
                {/* Dynamic talent points bar */}
                {availableTalentPoints > 0 && (
                    <div className="points-bar-wrapper">
                        <div className="points-bar-bg" />
                        <div
                            className="points-bar-fill talent-bar"
                            style={{ width: `${talentBarPercent}%` }}
                        />
                        <div className="points-bar-frame" />
                    </div>
                )}
                <div className="talent-points-hint">
                    {availableTalentPoints < maxTalentPoints && (
                        <span className="next-talent-hint">
                            Next at {availableTalentPoints === 0 ? 10 : availableTalentPoints === 1 ? 15 : 20} SP
                        </span>
                    )}
                    {availableTalentPoints > talentPointsSpent && (
                        <span className="unspent-hint">
                            {availableTalentPoints - talentPointsSpent} unspent
                        </span>
                    )}
                </div>
            </div>

            {isExpanded && (
                <>
                    <div className="branch-stats">
                        {Object.entries(statPointsByBranch).map(([stat, points]) => (
                            <div key={stat} className="branch-stat" data-branch={stat.toLowerCase()}>
                                <span className="branch-name">{stat}</span>
                                <span className="branch-count">+{points}</span>
                            </div>
                        ))}
                    </div>

                    <div className="controls-hint">
                        <p>🖱️ Drag to pan</p>
                        <p>🔍 Scroll to zoom</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default StatsPanel;
