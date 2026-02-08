import React, { useState } from 'react';
import { useCustomNames } from '../contexts/CustomNamesContext';
import './CustomNamesManager.css';

interface CustomNamesManagerProps {
    isOpen: boolean;
    onClose: () => void;
}

const CustomNamesManager: React.FC<CustomNamesManagerProps> = ({ isOpen, onClose }) => {
    const { customNamesData, clearAll, exportData, importData } = useCustomNames();
    const [importText, setImportText] = useState('');
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    if (!isOpen) return null;

    const handleExport = () => {
        const data = exportData();
        navigator.clipboard.writeText(data);
        setMessage({ type: 'success', text: 'Custom names exported to clipboard!' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleImport = () => {
        if (!importText.trim()) {
            setMessage({ type: 'error', text: 'Please paste JSON data first.' });
            setTimeout(() => setMessage(null), 3000);
            return;
        }

        const success = importData(importText);
        if (success) {
            setMessage({ type: 'success', text: 'Custom names imported successfully!' });
            setImportText('');
            setTimeout(() => setMessage(null), 3000);
        } else {
            setMessage({ type: 'error', text: 'Failed to import. Invalid JSON format.' });
            setTimeout(() => setMessage(null), 3000);
        }
    };

    const handleClearAll = () => {
        if (window.confirm('Are you sure you want to clear all custom names? This cannot be undone.')) {
            clearAll();
            setMessage({ type: 'success', text: 'All custom names cleared.' });
            setTimeout(() => setMessage(null), 3000);
        }
    };

    const customNodeCount = Object.keys(customNamesData.nodes).length;
    const customChoiceCount = Object.keys(customNamesData.choices).length;

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="custom-names-overlay" onClick={handleOverlayClick}>
            <div className="custom-names-panel">
                <div className="custom-names-header">
                    <h2>Custom Names Manager</h2>
                    <button className="close-button" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>

                <div className="custom-names-content">
                    {message && (
                        <div className={`custom-names-message ${message.type}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="custom-names-section">
                        <h3>Statistics</h3>
                        <div className="stats-grid">
                            <div className="stat-item">
                                <span className="stat-label">Custom Node Names:</span>
                                <span className="stat-value">{customNodeCount}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">Custom Choice Names:</span>
                                <span className="stat-value">{customChoiceCount}</span>
                            </div>
                        </div>
                    </div>

                    <div className="custom-names-section">
                        <h3>Export Custom Names</h3>
                        <p className="section-description">
                            Copy your custom names to clipboard as JSON for backup or sharing.
                        </p>
                        <button className="action-button export-button" onClick={handleExport}>
                            📋 Export to Clipboard
                        </button>
                    </div>

                    <div className="custom-names-section">
                        <h3>Import Custom Names</h3>
                        <p className="section-description">
                            Paste JSON data to import custom names. This will replace existing custom names.
                        </p>
                        <textarea
                            className="import-textarea"
                            value={importText}
                            onChange={(e) => setImportText(e.target.value)}
                            placeholder="Paste JSON data here..."
                            rows={6}
                        />
                        <button className="action-button import-button" onClick={handleImport}>
                            📥 Import from JSON
                        </button>
                    </div>

                    <div className="custom-names-section danger-section">
                        <h3>Danger Zone</h3>
                        <p className="section-description">
                            Clear all custom names. This action cannot be undone.
                        </p>
                        <button className="action-button danger-button" onClick={handleClearAll}>
                            🗑️ Clear All Custom Names
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomNamesManager;
