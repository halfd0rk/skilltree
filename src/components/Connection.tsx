import React, { useMemo } from 'react';
import type { Position } from '../types';

interface ConnectionProps {
    start: Position;
    end: Position;
    status: 'active' | 'inactive' | 'potential';
    color?: string;
    isAtMaxBudget?: boolean;
}

const Connection: React.FC<ConnectionProps> = ({ start, end, status, color, isAtMaxBudget = false }) => {
    const strokeColor = (status === 'active' || status === 'potential')
        ? (color || 'var(--text-primary)')
        : 'var(--connection-inactive)';

    const length = useMemo(() => Math.hypot(end.x - start.x, end.y - start.y), [start, end]);

    // Use straight linear path
    const pathData = `M ${start.x} ${start.y} L ${end.x} ${end.y}`;

    // Determine opacity multipliers based on status and budget
    const isPotential = status === 'potential';
    const glowOpacity = isPotential ? (isAtMaxBudget ? 0 : 0.25) : 1;
    const isActive = status === 'active';

    return (
        <g>
            {/* Only show connections when active or potential */}
            {status === 'inactive' && null}

            {/* Outer neon glow for active/potential connections */}
            {(isActive || isPotential) && glowOpacity > 0 && (
                <path
                    d={pathData}
                    stroke={strokeColor}
                    strokeWidth="20"
                    fill="none"
                    strokeOpacity={0.15 * glowOpacity}
                    style={{ filter: 'blur(12px)', transition: 'stroke 0.5s, stroke-opacity 0.5s' }}
                />
            )}

            {/* Middle neon glow for active/potential connections */}
            {(isActive || isPotential) && glowOpacity > 0 && (
                <path
                    d={pathData}
                    stroke={strokeColor}
                    strokeWidth="12"
                    fill="none"
                    strokeOpacity={0.4 * glowOpacity}
                    style={{ filter: 'blur(8px)', transition: 'stroke 0.5s, stroke-opacity 0.5s' }}
                />
            )}

            {/* Inner glow for active/potential connections */}
            {(isActive || isPotential) && glowOpacity > 0 && (
                <path
                    d={pathData}
                    stroke={strokeColor}
                    strokeWidth="6"
                    fill="none"
                    strokeOpacity={0.7 * glowOpacity}
                    style={{ filter: 'blur(4px)', transition: 'stroke 0.5s, stroke-opacity 0.5s' }}
                />
            )}

            {/* Main Line with animation */}
            <path
                d={pathData}
                stroke={strokeColor}
                strokeWidth={isActive ? 2.5 : isPotential ? 2 : 1}
                fill="none"
                strokeDasharray={isActive ? length : 0}
                strokeDashoffset={isActive ? 0 : length}
                style={{
                    transition: 'stroke-dashoffset 1s ease-out, stroke 0.5s, opacity 0.5s',
                    opacity: isActive ? 1 : isPotential ? (isAtMaxBudget ? 0.3 : 0.5) : 0.3,
                    filter: isActive ? `drop-shadow(0 0 3px ${strokeColor})` : 'none'
                }}
            />

            {/* Animated particle effect on active connections only */}
            {isActive && (
                <>
                    <circle r="4" fill={strokeColor} opacity="0.9" filter="blur(2px)">
                        <animateMotion dur="2.5s" repeatCount="indefinite" path={pathData} />
                    </circle>
                    <circle r="2" fill="white" opacity="1">
                        <animateMotion dur="2.5s" repeatCount="indefinite" path={pathData} />
                    </circle>
                </>
            )}
        </g>
    );
};

export default Connection;
