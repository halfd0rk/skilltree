/**
 * This script updates the data.ts file with changes from the editor
 * Usage: node scripts/update-data.js <json-file>
 */

const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '../src/data.ts');

// Read the JSON data from stdin or file argument
let updatesJSON;
if (process.argv[2]) {
    updatesJSON = fs.readFileSync(process.argv[2], 'utf8');
} else {
    console.error('Usage: node scripts/update-data.js <json-file>');
    process.exit(1);
}

const updates = JSON.parse(updatesJSON);

// Read the current data.ts file
let dataContent = fs.readFileSync(dataFilePath, 'utf8');

// Update each node's choices in the file
updates.forEach(update => {
    const { nodeId, choices } = update;

    // Generate the choices code
    const choicesCode = choices.map(choice => `        {
            id: '${choice.id}',
            name: '${choice.name.replace(/'/g, "\\'")}',
            description: '${choice.description.replace(/'/g, "\\'")}',
            icon: '${choice.icon}',
            color: '${choice.color}'
        }`).join(',\n');

    // Find and replace the choices for this specific node
    // This is a simplified version - you may need to adjust the regex based on your file structure
    const nodePattern = new RegExp(`(id:\\s*['"]${nodeId}['"][\\s\\S]*?choices:\\s*\\[)[\\s\\S]*?(\\]\\s*,)`, 'g');

    dataContent = dataContent.replace(nodePattern, `$1\n${choicesCode}\n        $2`);
});

// Write the updated content back to the file
fs.writeFileSync(dataFilePath, dataContent, 'utf8');

console.log('✅ Successfully updated data.ts');
console.log('🔄 Reload your browser to see the changes');
