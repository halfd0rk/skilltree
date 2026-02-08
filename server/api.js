/**
 * Simple API server to handle file writes for the skill tree editor
 * This allows the browser app to save changes directly to data.ts
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function setupAPI(app) {
    // Endpoint to save node updates
    app.post('/api/save-node', async (req, res) => {
        try {
            const { nodeId, choices } = req.body;

            const dataFilePath = path.join(__dirname, '../src/data.ts');
            let content = fs.readFileSync(dataFilePath, 'utf8');

            // Find the node and update its choices
            // Look for the node definition and replace its choices array
            const nodeRegex = new RegExp(
                `(const\\s+\\w+Node\\d*:\\s*SkillNodeData\\s*=\\s*{[^}]*id:\\s*['"\`]${nodeId}['"\`][^}]*choices:\\s*\\[)[^\\]]*`,
                's'
            );

            const choicesStr = JSON.stringify(choices, null, 12);
            content = content.replace(nodeRegex, `$1${choicesStr}`);

            fs.writeFileSync(dataFilePath, content, 'utf8');

            res.json({ success: true, message: 'Node updated successfully' });
        } catch (error) {
            console.error('Error saving node:', error);
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // Endpoint to get all node data
    app.get('/api/nodes', (req, res) => {
        try {
            // Return current nodes data
            const dataFilePath = path.join(__dirname, '../src/data.ts');
            const content = fs.readFileSync(dataFilePath, 'utf8');

            res.json({ success: true, content });
        } catch (error) {
            console.error('Error reading nodes:', error);
            res.status(500).json({ success: false, error: error.message });
        }
    });
}
