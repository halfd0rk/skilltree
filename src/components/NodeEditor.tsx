import React, { useState } from 'react';
import type { SkillNodeData, SkillChoice } from '../types';
import './NodeEditor.css';

interface NodeEditorProps {
    node: SkillNodeData;
    onSave: (updatedNode: SkillNodeData) => void;
    onClose: () => void;
}

const NodeEditor: React.FC<NodeEditorProps> = ({ node, onSave, onClose }) => {
    const nodeId = node.id; // Node ID is read-only
    const [choices, setChoices] = useState<SkillChoice[]>([...node.choices]);
    const [iconMode, setIconMode] = useState<Record<number, 'emoji' | 'image'>>({});
    const [error, setError] = useState<string>('');

    const handleChoiceChange = (index: number, field: keyof SkillChoice, value: string) => {
        const newChoices = [...choices];
        newChoices[index] = { ...newChoices[index], [field]: value };
        setChoices(newChoices);
    };

    const handleImageUpload = (index: number, file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target?.result as string;
            handleChoiceChange(index, 'icon', dataUrl);
        };
        reader.readAsDataURL(file);
    };

    const toggleIconMode = (index: number) => {
        setIconMode(prev => ({
            ...prev,
            [index]: prev[index] === 'image' ? 'emoji' : 'image'
        }));

        // If switching from image to emoji and current icon is a data URL, clear it
        if (iconMode[index] === 'image' && choices[index].icon.startsWith('data:')) {
            handleChoiceChange(index, 'icon', '✨');
        }
    };

    const handleAddChoice = () => {
        const newChoice: SkillChoice = {
            id: `${nodeId}-choice-${choices.length}`,
            name: 'New Choice',
            description: 'Description here',
            icon: '✨',
            color: choices[0]?.color || '#ffffff'
        };
        setChoices([...choices, newChoice]);
    };

    const handleRemoveChoice = (index: number) => {
        if (choices.length <= 1) {
            setError('A node must have at least one choice.');
            return;
        }
        const newChoices = choices.filter((_, i) => i !== index);
        setChoices(newChoices);
        setError('');
    };

    const handleSave = () => {
        // Validate choices
        if (choices.length === 0) {
            setError('Node must have at least one choice.');
            return;
        }

        for (const choice of choices) {
            if (!choice.name.trim()) {
                setError('All choices must have a name.');
                return;
            }
        }

        const updatedNode: SkillNodeData = {
            ...node,
            choices: choices
        };

        onSave(updatedNode);
        onClose();
    };

    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const isImageIcon = (icon: string) => icon.startsWith('data:');

    return (
        <div className="node-editor-overlay" onClick={handleOverlayClick}>
            <div className="node-editor-panel">
                <div className="node-editor-header">
                    <h2>Edit Node</h2>
                    <button className="close-button" onClick={onClose} aria-label="Close">
                        ×
                    </button>
                </div>

                <div className="node-editor-content">
                    {error && <div className="node-editor-error">{error}</div>}

                    <div className="node-editor-section">
                        <label htmlFor="node-id">Node ID (Read-Only)</label>
                        <input
                            id="node-id"
                            type="text"
                            value={nodeId}
                            readOnly
                            className="node-editor-input"
                            style={{ backgroundColor: '#1a1a2e', cursor: 'not-allowed', opacity: 0.7 }}
                        />
                        <small className="node-editor-hint">
                            Node IDs are permanent and cannot be changed.
                        </small>
                    </div>

                    <div className="node-editor-section">
                        <div className="section-header">
                            <h3>Choices</h3>
                            <button
                                className="add-choice-button"
                                onClick={handleAddChoice}
                                aria-label="Add choice"
                            >
                                + Add Choice
                            </button>
                        </div>

                        <div className="choices-list">
                            {choices.map((choice, index) => {
                                const currentIconMode = iconMode[index] || (isImageIcon(choice.icon) ? 'image' : 'emoji');

                                return (
                                    <div key={index} className="choice-editor">
                                        <div className="choice-header">
                                            <span className="choice-number">Choice {index + 1}</span>
                                            {choices.length > 1 && (
                                                <button
                                                    className="remove-choice-button"
                                                    onClick={() => handleRemoveChoice(index)}
                                                    aria-label="Remove choice"
                                                >
                                                    ×
                                                </button>
                                            )}
                                        </div>

                                        <div className="choice-field">
                                            <label htmlFor={`choice-name-${index}`}>Name</label>
                                            <input
                                                id={`choice-name-${index}`}
                                                type="text"
                                                value={choice.name}
                                                onChange={(e) => handleChoiceChange(index, 'name', e.target.value)}
                                                className="node-editor-input"
                                            />
                                        </div>

                                        <div className="choice-field">
                                            <label htmlFor={`choice-description-${index}`}>Description</label>
                                            <textarea
                                                id={`choice-description-${index}`}
                                                value={choice.description}
                                                onChange={(e) => handleChoiceChange(index, 'description', e.target.value)}
                                                className="node-editor-textarea"
                                                rows={2}
                                            />
                                        </div>

                                        <div className="choice-field">
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                                <label>Icon</label>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleIconMode(index)}
                                                    className="icon-mode-toggle"
                                                    style={{
                                                        padding: '4px 12px',
                                                        fontSize: '0.8rem',
                                                        background: 'linear-gradient(135deg, #4a5568, #2d3748)',
                                                        border: '1px solid rgba(100, 100, 200, 0.3)',
                                                        borderRadius: '4px',
                                                        color: '#fff',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    {currentIconMode === 'emoji' ? '📷 Switch to Image' : '😀 Switch to Emoji'}
                                                </button>
                                            </div>

                                            {currentIconMode === 'emoji' ? (
                                                <input
                                                    id={`choice-icon-${index}`}
                                                    type="text"
                                                    value={isImageIcon(choice.icon) ? '✨' : choice.icon}
                                                    onChange={(e) => handleChoiceChange(index, 'icon', e.target.value)}
                                                    className="node-editor-input icon-input"
                                                    maxLength={2}
                                                    placeholder="Enter emoji"
                                                />
                                            ) : (
                                                <div className="image-upload-container">
                                                    <input
                                                        id={`choice-image-${index}`}
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (file) handleImageUpload(index, file);
                                                        }}
                                                        className="image-upload-input"
                                                        style={{ display: 'none' }}
                                                    />
                                                    <label
                                                        htmlFor={`choice-image-${index}`}
                                                        className="image-upload-label"
                                                        style={{
                                                            display: 'block',
                                                            padding: '12px',
                                                            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                                                            border: '2px dashed rgba(100, 100, 200, 0.3)',
                                                            borderRadius: '6px',
                                                            textAlign: 'center',
                                                            cursor: 'pointer',
                                                            transition: 'all 0.3s'
                                                        }}
                                                    >
                                                        {isImageIcon(choice.icon) ? (
                                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                                                <img
                                                                    src={choice.icon}
                                                                    alt="Icon preview"
                                                                    style={{
                                                                        width: '60px',
                                                                        height: '60px',
                                                                        objectFit: 'cover',
                                                                        borderRadius: '4px'
                                                                    }}
                                                                />
                                                                <span style={{ fontSize: '0.85rem', color: '#888' }}>Click to change image</span>
                                                            </div>
                                                        ) : (
                                                            <>
                                                                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>📷</div>
                                                                <div style={{ fontSize: '0.9rem' }}>Click to upload image</div>
                                                                <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '4px' }}>
                                                                    PNG, JPG, GIF (recommended: square images)
                                                                </div>
                                                            </>
                                                        )}
                                                    </label>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="node-editor-footer">
                    <button className="cancel-button" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="save-button" onClick={handleSave}>
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default NodeEditor;
