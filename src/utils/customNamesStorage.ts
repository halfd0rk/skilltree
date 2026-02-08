/**
 * Custom Names Storage Utility
 * Provides persistent storage for user-defined custom names that overlay default names
 */

export interface CustomNodeName {
    nodeId: string;
    customName?: string;
}

export interface CustomChoiceName {
    nodeId: string;
    choiceId: string;
    customName?: string;
    customDescription?: string;
}

export interface CustomNamesData {
    nodes: Record<string, CustomNodeName>;
    choices: Record<string, CustomChoiceName>;
    version: number;
}

const STORAGE_KEY = 'skilltree_custom_names';
const CURRENT_VERSION = 1;

/**
 * Get all custom names from localStorage
 */
export const loadCustomNames = (): CustomNamesData => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return createEmptyCustomNames();
        }

        const data = JSON.parse(stored) as CustomNamesData;

        // Version migration logic can go here in the future
        if (data.version !== CURRENT_VERSION) {
            console.warn('Custom names data version mismatch, resetting...');
            return createEmptyCustomNames();
        }

        return data;
    } catch (error) {
        console.error('Error loading custom names:', error);
        return createEmptyCustomNames();
    }
};

/**
 * Save all custom names to localStorage
 */
export const saveCustomNames = (data: CustomNamesData): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving custom names:', error);
    }
};

/**
 * Create an empty custom names structure
 */
const createEmptyCustomNames = (): CustomNamesData => {
    return {
        nodes: {},
        choices: {},
        version: CURRENT_VERSION
    };
};

/**
 * Set custom name for a node
 */
export const setCustomNodeName = (nodeId: string, customName: string | undefined): void => {
    const data = loadCustomNames();

    if (customName && customName.trim()) {
        data.nodes[nodeId] = { nodeId, customName: customName.trim() };
    } else {
        delete data.nodes[nodeId];
    }

    saveCustomNames(data);
};

/**
 * Get custom name for a node
 */
export const getCustomNodeName = (nodeId: string): string | undefined => {
    const data = loadCustomNames();
    return data.nodes[nodeId]?.customName;
};

/**
 * Set custom name and/or description for a choice
 */
export const setCustomChoiceName = (
    nodeId: string,
    choiceId: string,
    customName?: string,
    customDescription?: string
): void => {
    const data = loadCustomNames();
    const key = `${nodeId}:${choiceId}`;

    const hasName = customName && customName.trim();
    const hasDesc = customDescription && customDescription.trim();

    if (hasName || hasDesc) {
        data.choices[key] = {
            nodeId,
            choiceId,
            customName: hasName ? customName.trim() : undefined,
            customDescription: hasDesc ? customDescription.trim() : undefined
        };
    } else {
        delete data.choices[key];
    }

    saveCustomNames(data);
};

/**
 * Get custom name/description for a choice
 */
export const getCustomChoiceData = (nodeId: string, choiceId: string): CustomChoiceName | undefined => {
    const data = loadCustomNames();
    const key = `${nodeId}:${choiceId}`;
    return data.choices[key];
};

/**
 * Clear all custom names
 */
export const clearAllCustomNames = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error clearing custom names:', error);
    }
};

/**
 * Export custom names as JSON (for backup/sharing)
 */
export const exportCustomNames = (): string => {
    const data = loadCustomNames();
    return JSON.stringify(data, null, 2);
};

/**
 * Import custom names from JSON
 */
export const importCustomNames = (jsonString: string): boolean => {
    try {
        const data = JSON.parse(jsonString) as CustomNamesData;

        // Validate structure
        if (!data.nodes || !data.choices || typeof data.version !== 'number') {
            throw new Error('Invalid custom names data structure');
        }

        saveCustomNames(data);
        return true;
    } catch (error) {
        console.error('Error importing custom names:', error);
        return false;
    }
};

/**
 * Get display name for a node (custom or default)
 */
export const getNodeDisplayName = (nodeId: string, defaultName: string): string => {
    const customName = getCustomNodeName(nodeId);
    return customName || defaultName;
};

/**
 * Get display name for a choice (custom or default)
 */
export const getChoiceDisplayName = (nodeId: string, choiceId: string, defaultName: string): string => {
    const customData = getCustomChoiceData(nodeId, choiceId);
    return customData?.customName || defaultName;
};

/**
 * Get display description for a choice (custom or default)
 */
export const getChoiceDisplayDescription = (nodeId: string, choiceId: string, defaultDescription: string): string => {
    const customData = getCustomChoiceData(nodeId, choiceId);
    return customData?.customDescription || defaultDescription;
};
