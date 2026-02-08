/**
 * Rune Icon Mappings
 *
 * Maps 1-cost node IDs to rune icons from the sprite sheet.
 * These nodes show gray runes when locked/available, yellow when unlocked.
 *
 * For ability icons (cost >= 2 nodes), see nodeDescriptions.ts
 */

export interface RuneMapping {
    rune: string;  // Rune name (e.g., 'uruz', 'ansuz')
}

/**
 * Rune Mappings for 1-Cost Nodes
 *
 * Format: nodeId -> { rune: runeName }
 *
 * These nodes show gray runes when locked/available, yellow when unlocked.
 * Each node has a unique rune assigned.
 *
 * Available runes (row, yellow col -> gray col):
 * - ansuz (0, 3->0), teiwaz (0, 4->1)
 * - berkana (1, 3->0), jera (1, 4->1), kano (1, 5->2)
 * - odin (2, 3->0), isa (2, 5->2)
 * - inguz (3, 3->0), ehwaz (3, 4->1), thurisa (3, 5->2)
 * - gebo (4, 3->0), uruz (4, 4->1)
 * - algiz (5, 3->0), dagaz (5, 4->1), nauthiz (5, 5->2)
 * - perth (6, 3->0), fehu (6, 4->1), eibwaz (6, 5->2)
 * - sowelu (7, 3->0), laguz (7, 4->1), raido (7, 5->2)
 */
export const runeNodeMappings: Record<string, RuneMapping> = {
    // ============================================
    // TIER-1 MAIN BRANCH NODES
    // ============================================
    'str-1': { rune: 'uruz' },      // Strength - col 4
    'int-1': { rune: 'ansuz' },     // Signals - col 3
    'dex-1': { rune: 'ehwaz' },     // Movement - col 4
    'wis-1': { rune: 'kano' },      // Opening - col 5
    'pre-1': { rune: 'algiz' },     // Protection - col 3
    'tou-1': { rune: 'eibwaz' },    // Defense - col 5

    // ============================================
    // GATEWAY NODES (between tier-1 and hybrid)
    // ============================================
    'str_int-1': { rune: 'gebo' },     // Partnership
    'int_dex-1': { rune: 'dagaz' },    // Breakthrough
    'dex_wis-1': { rune: 'sowelu' },   // Wholeness
    'wis_pre-1': { rune: 'perth' },    // Initiation
    'pre_tou-1': { rune: 'nauthiz' },  // Constraint
    'tou_str-1': { rune: 'fehu' },     // Possessions

    // ============================================
    // HYBRID NODES (depth 3.1, cost 1)
    // ============================================
    'str_int-2': { rune: 'inguz' },    // Fertility
    'int_dex-2': { rune: 'teiwaz' },   // Warrior
    'dex_wis-2': { rune: 'berkana' },  // Growth
    'wis_pre-2': { rune: 'jera' },     // Harvest
    'pre_tou-2': { rune: 'laguz' },    // Flow
    'tou_str-2': { rune: 'raido' },    // Journey
};

/**
 * Get rune mapping for a 1-cost node
 * Returns undefined if no mapping exists
 */
export const getRuneMapping = (nodeId: string): RuneMapping | undefined => {
    return runeNodeMappings[nodeId];
};

/**
 * Check if a node uses rune icons
 */
export const isRuneNode = (nodeId: string): boolean => {
    return nodeId in runeNodeMappings;
};
