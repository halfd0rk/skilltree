/**
 * Persistent storage for node data changes
 * Stores overrides in localStorage that persist across sessions
 */

import type { SkillNodeData, SkillChoice } from '../types';

const STORAGE_KEY = 'skill-tree-node-overrides';

export interface NodeOverride {
    nodeId: string;
    choices: SkillChoice[];
}

/**
 * Load all node overrides from localStorage
 */
export const loadNodeOverrides = (): Map<string, SkillChoice[]> => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return new Map();

        const overrides: NodeOverride[] = JSON.parse(data);
        return new Map(overrides.map(o => [o.nodeId, o.choices]));
    } catch (error) {
        console.error('Failed to load node overrides:', error);
        return new Map();
    }
};

/**
 * Save a node's choices override
 */
export const saveNodeOverride = (nodeId: string, choices: SkillChoice[]): void => {
    const overrides = loadNodeOverrides();
    overrides.set(nodeId, choices);

    const overridesArray: NodeOverride[] = Array.from(overrides.entries()).map(([id, choices]) => ({
        nodeId: id,
        choices
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(overridesArray, null, 2));
};

/**
 * Remove a node's override
 */
export const removeNodeOverride = (nodeId: string): void => {
    const overrides = loadNodeOverrides();
    overrides.delete(nodeId);

    const overridesArray: NodeOverride[] = Array.from(overrides.entries()).map(([id, choices]) => ({
        nodeId: id,
        choices
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(overridesArray, null, 2));
};

/**
 * Clear all node overrides
 */
export const clearAllNodeOverrides = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};

/**
 * Apply overrides to a list of nodes
 */
export const applyNodeOverrides = (nodes: SkillNodeData[]): SkillNodeData[] => {
    const overrides = loadNodeOverrides();
    if (overrides.size === 0) return nodes;

    return nodes.map(node => {
        const override = overrides.get(node.id);
        if (!override) return node;

        return {
            ...node,
            choices: override
        };
    });
};

/**
 * Export all overrides as JSON string
 */
export const exportNodeOverrides = (): string => {
    const overrides = loadNodeOverrides();
    const overridesArray: NodeOverride[] = Array.from(overrides.entries()).map(([id, choices]) => ({
        nodeId: id,
        choices
    }));
    return JSON.stringify(overridesArray, null, 2);
};

/**
 * Import overrides from JSON string
 */
export const importNodeOverrides = (jsonString: string): boolean => {
    try {
        const overrides: NodeOverride[] = JSON.parse(jsonString);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides, null, 2));
        return true;
    } catch (error) {
        console.error('Failed to import node overrides:', error);
        return false;
    }
};
