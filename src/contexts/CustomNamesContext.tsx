import React, { createContext, useContext, useState, useCallback } from 'react';
import {
    loadCustomNames,
    setCustomNodeName as storageSetNodeName,
    setCustomChoiceName as storageSetChoiceName,
    getNodeDisplayName,
    getChoiceDisplayName,
    getChoiceDisplayDescription,
    clearAllCustomNames,
    exportCustomNames,
    importCustomNames,
    type CustomNamesData
} from '../utils/customNamesStorage';

interface CustomNamesContextType {
    customNamesData: CustomNamesData;
    getNodeName: (nodeId: string, defaultName: string) => string;
    getChoiceName: (nodeId: string, choiceId: string, defaultName: string) => string;
    getChoiceDescription: (nodeId: string, choiceId: string, defaultDescription: string) => string;
    setNodeName: (nodeId: string, customName: string | undefined) => void;
    setChoiceName: (nodeId: string, choiceId: string, customName?: string, customDescription?: string) => void;
    clearAll: () => void;
    exportData: () => string;
    importData: (jsonString: string) => boolean;
    refresh: () => void;
}

const CustomNamesContext = createContext<CustomNamesContextType | undefined>(undefined);

export const CustomNamesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [customNamesData, setCustomNamesData] = useState<CustomNamesData>(() => loadCustomNames());

    // Refresh data from localStorage
    const refresh = useCallback(() => {
        setCustomNamesData(loadCustomNames());
    }, []);

    // Get display name for a node
    const getNodeName = useCallback((nodeId: string, defaultName: string): string => {
        return getNodeDisplayName(nodeId, defaultName);
    }, []);

    // Get display name for a choice
    const getChoiceName = useCallback((nodeId: string, choiceId: string, defaultName: string): string => {
        return getChoiceDisplayName(nodeId, choiceId, defaultName);
    }, []);

    // Get display description for a choice
    const getChoiceDescription = useCallback((nodeId: string, choiceId: string, defaultDescription: string): string => {
        return getChoiceDisplayDescription(nodeId, choiceId, defaultDescription);
    }, []);

    // Set custom name for a node
    const setNodeName = useCallback((nodeId: string, customName: string | undefined) => {
        storageSetNodeName(nodeId, customName);
        refresh();
    }, [refresh]);

    // Set custom name/description for a choice
    const setChoiceName = useCallback((nodeId: string, choiceId: string, customName?: string, customDescription?: string) => {
        storageSetChoiceName(nodeId, choiceId, customName, customDescription);
        refresh();
    }, [refresh]);

    // Clear all custom names
    const clearAll = useCallback(() => {
        clearAllCustomNames();
        refresh();
    }, [refresh]);

    // Export custom names as JSON
    const exportData = useCallback((): string => {
        return exportCustomNames();
    }, []);

    // Import custom names from JSON
    const importData = useCallback((jsonString: string): boolean => {
        const success = importCustomNames(jsonString);
        if (success) {
            refresh();
        }
        return success;
    }, [refresh]);

    const value: CustomNamesContextType = {
        customNamesData,
        getNodeName,
        getChoiceName,
        getChoiceDescription,
        setNodeName,
        setChoiceName,
        clearAll,
        exportData,
        importData,
        refresh
    };

    return (
        <CustomNamesContext.Provider value={value}>
            {children}
        </CustomNamesContext.Provider>
    );
};

export const useCustomNames = (): CustomNamesContextType => {
    const context = useContext(CustomNamesContext);
    if (!context) {
        throw new Error('useCustomNames must be used within a CustomNamesProvider');
    }
    return context;
};
