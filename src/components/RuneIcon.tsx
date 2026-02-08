import React from 'react';
import './RuneIcon.css';

// Rune sprite sheet mapping
// The sprite sheet has 6 columns × 8 rows:
// - Columns 0, 1, 2 = Gray/stone runes
// - Columns 3, 4, 5 = Yellow/gold runes (same pattern, different color)
// The yellow column is stored, gray = yellowCol - 3
const RUNES: Record<string, { yellowCol: number; row: number; meaning: string }> = {
    // Row 0
    ansuz:   { yellowCol: 3, row: 0, meaning: 'Signals' },      // F-like shape
    teiwaz:  { yellowCol: 4, row: 0, meaning: 'Warrior' },      // Arrow up

    // Row 1
    berkana: { yellowCol: 3, row: 1, meaning: 'Growth' },       // Angular B
    jera:    { yellowCol: 4, row: 1, meaning: 'Harvest' },      // Arrow variant
    kano:    { yellowCol: 5, row: 1, meaning: 'Opening' },      // < shape

    // Row 2
    odin:    { yellowCol: 3, row: 2, meaning: 'Unknowable' },   // Blank/faded
    isa:     { yellowCol: 5, row: 2, meaning: 'Standstill' },   // Vertical line

    // Row 3
    inguz:   { yellowCol: 3, row: 3, meaning: 'Fertility' },    // Diamond shape
    ehwaz:   { yellowCol: 4, row: 3, meaning: 'Movement' },     // M shape
    thurisa: { yellowCol: 5, row: 3, meaning: 'Gateway' },      // Thorn shape

    // Row 4
    gebo:    { yellowCol: 3, row: 4, meaning: 'Partnership' },  // X shape
    uruz:    { yellowCol: 4, row: 4, meaning: 'Strength' },     // Y-like

    // Row 5
    algiz:   { yellowCol: 3, row: 5, meaning: 'Protection' },   // Y shape
    dagaz:   { yellowCol: 4, row: 5, meaning: 'Breakthrough' }, // Hourglass
    nauthiz: { yellowCol: 5, row: 5, meaning: 'Constraint' },   // X variant

    // Row 6
    perth:   { yellowCol: 3, row: 6, meaning: 'Initiation' },   // Cup/P shape
    fehu:    { yellowCol: 4, row: 6, meaning: 'Possessions' },  // X-like
    eibwaz:  { yellowCol: 5, row: 6, meaning: 'Defense' },      // Cross shape

    // Row 7
    sowelu:  { yellowCol: 3, row: 7, meaning: 'Wholeness' },    // S/lightning
    laguz:   { yellowCol: 4, row: 7, meaning: 'Flow' },         // L-like
    raido:   { yellowCol: 5, row: 7, meaning: 'Journey' },      // R-like
};

export type RuneVariant = 'gray' | 'yellow';

interface RuneIconProps {
    rune: string;
    size?: number;
    className?: string;
    variant?: RuneVariant;  // 'gray' for locked, 'yellow' for unlocked
}

const RuneIcon: React.FC<RuneIconProps> = ({ rune, size = 32, className = '', variant = 'yellow' }) => {
    const runeData = RUNES[rune.toLowerCase()];

    if (!runeData) {
        console.warn(`Unknown rune: ${rune}`);
        return <span>?</span>;
    }

    // Calculate column based on variant
    // Gray runes are in columns 0-2, Yellow in columns 3-5
    const col = variant === 'gray'
        ? runeData.yellowCol - 3  // Gray column = yellow column - 3
        : runeData.yellowCol;

    // Original sprite is 32x32 per rune, scale proportionally
    const scale = size / 32;
    const spriteWidth = 6 * 32 * scale;  // 6 columns
    const spriteHeight = 8 * 32 * scale; // 8 rows
    const x = col * 32 * scale;
    const y = runeData.row * 32 * scale;

    return (
        <span
            className={`rune-icon ${className}`}
            style={{
                width: size,
                height: size,
                backgroundPosition: `-${x}px -${y}px`,
                backgroundSize: `${spriteWidth}px ${spriteHeight}px`,
            }}
            title={runeData.meaning}
        />
    );
};

// Helper to check if an icon string is a rune reference
export const isRuneIcon = (icon: string): boolean => {
    return icon.startsWith('rune:');
};

// Helper to get the rune name from a rune icon string
export const getRuneName = (icon: string): string => {
    return icon.replace('rune:', '');
};

export default RuneIcon;
