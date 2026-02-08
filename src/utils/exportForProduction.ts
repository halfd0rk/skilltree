/**
 * Utilities to prepare localStorage overrides for production integration
 * This helps transition custom changes into the live app's default data
 */

import { loadNodeOverrides } from './nodeDataStorage';
import type { SkillChoice } from '../types';

interface ProductionNodeData {
    nodeId: string;
    choices: SkillChoice[];
}

/**
 * Export localStorage overrides formatted for integration into data.ts
 */
export const exportForProduction = (): string => {
    const overrides = loadNodeOverrides();

    if (overrides.size === 0) {
        return '// No custom overrides to export';
    }

    let output = `// Custom node data overrides for production
// Generated: ${new Date().toISOString()}
// These overrides should be integrated into data.ts

const productionOverrides: Record<string, SkillChoice[]> = {\n`;

    overrides.forEach((choices, nodeId) => {
        output += `    '${nodeId}': [\n`;

        choices.forEach((choice, index) => {
            const isImage = choice.icon.startsWith('data:');
            const iconComment = isImage ? ' // Image data URL (base64 encoded)' : '';

            output += `        {\n`;
            output += `            id: '${choice.id}',\n`;
            output += `            name: '${choice.name.replace(/'/g, "\\'")}',\n`;
            output += `            description: '${choice.description.replace(/'/g, "\\'")}',\n`;
            output += `            icon: '${isImage ? '[IMAGE_DATA_URL]' : choice.icon}',${iconComment}\n`;
            output += `            color: '${choice.color}'\n`;
            output += `        }${index < choices.length - 1 ? ',' : ''}\n`;
        });

        output += `    ],\n`;
    });

    output += `};\n\n`;
    output += `// Instructions for integration:\n`;
    output += `// 1. Copy the productionOverrides object above\n`;
    output += `// 2. In data.ts, after generating nodes, apply these overrides:\n`;
    output += `//    nodes.forEach(node => {\n`;
    output += `//        if (productionOverrides[node.id]) {\n`;
    output += `//            node.choices = productionOverrides[node.id];\n`;
    output += `//        }\n`;
    output += `//    });\n`;
    output += `// 3. For image icons, replace '[IMAGE_DATA_URL]' with the actual data URL\n`;
    output += `//    or save images as files and import them\n`;

    return output;
};

/**
 * Export as JSON for easier programmatic processing
 */
export const exportAsJSON = (): string => {
    const overrides = loadNodeOverrides();
    const data: ProductionNodeData[] = Array.from(overrides.entries()).map(([nodeId, choices]) => ({
        nodeId,
        choices
    }));

    return JSON.stringify(data, null, 2);
};

/**
 * Download production export as a file
 */
export const downloadProductionExport = () => {
    const content = exportForProduction();
    const blob = new Blob([content], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skill-tree-production-overrides-${Date.now()}.ts`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

/**
 * Download JSON export
 */
export const downloadJSONExport = () => {
    const content = exportAsJSON();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skill-tree-overrides-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

/**
 * Copy production export to clipboard
 */
export const copyProductionExport = async (): Promise<boolean> => {
    try {
        const content = exportForProduction();
        await navigator.clipboard.writeText(content);
        return true;
    } catch (err) {
        console.error('Failed to copy to clipboard:', err);
        return false;
    }
};
