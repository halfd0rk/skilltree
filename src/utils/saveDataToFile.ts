import type { SkillNodeData } from '../types';

/**
 * Generates the updated data.ts file content with the modified nodes
 */
export const generateDataFileContent = (nodes: SkillNodeData[]): string => {
    // Build the choices data structure
    const nodeChoicesMap = new Map<string, string>();

    nodes.forEach(node => {
        const choicesCode = node.choices.map(choice => `        {
            id: '${choice.id}',
            name: '${choice.name.replace(/'/g, "\\'")}',
            description: '${choice.description.replace(/'/g, "\\'")}',
            icon: '${choice.icon}',
            color: '${choice.color}'
        }`).join(',\n');

        nodeChoicesMap.set(node.id, choicesCode);
    });

    // Read the current data.ts content to preserve the structure
    // For now, we'll provide instructions to the user on how to manually update
    return `// Save these changes to your data.ts file
// Update the choices arrays for the following nodes:

${Array.from(nodeChoicesMap.entries()).map(([nodeId, choicesCode]) => `
// Node: ${nodeId}
choices: [
${choicesCode}
]`).join('\n\n')}

// Instructions:
// 1. Open src/data.ts
// 2. Find each node by its ID
// 3. Replace the choices array with the generated code above
// 4. Save the file and reload the application
`;
};

/**
 * Downloads the data file updates as a text file
 */
export const downloadDataUpdates = (nodes: SkillNodeData[]) => {
    const content = generateDataFileContent(nodes);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data-updates.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

/**
 * Copies the data file updates to clipboard
 */
export const copyDataUpdatesToClipboard = async (nodes: SkillNodeData[]) => {
    const content = generateDataFileContent(nodes);
    try {
        await navigator.clipboard.writeText(content);
        return true;
    } catch (err) {
        console.error('Failed to copy to clipboard:', err);
        return false;
    }
};
