import React from 'react';
import type { SkillChoice } from '../types';
import { Button } from '@/components/ui/warcraftcn/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/warcraftcn/card';
import RuneIcon, { isRuneIcon, getRuneName, type RuneVariant } from './RuneIcon';
import './ChoiceModal.css';

// Helper to check if icon is an image path
const isImagePath = (icon: string): boolean => {
    return icon.startsWith('/') || icon.startsWith('data:') || icon.startsWith('http');
};

// Helper to render an icon (emoji, image path, or rune)
// Choice modal shows yellow runes since user is selecting/unlocking
const renderIcon = (icon: string, size: number = 64, variant: RuneVariant = 'yellow') => {
    if (isImagePath(icon)) {
        return (
            <img
                src={icon}
                alt="ability icon"
                style={{
                    width: size,
                    height: size,
                    objectFit: 'contain',
                }}
            />
        );
    }
    if (isRuneIcon(icon)) {
        return <RuneIcon rune={getRuneName(icon)} size={size} variant={variant} />;
    }
    return icon;
};

interface ChoiceModalProps {
    choices: SkillChoice[];
    onSelect: (choice: SkillChoice) => void;
    onClose: () => void;
}

const ChoiceModal: React.FC<ChoiceModalProps> = ({ choices, onSelect, onClose }) => {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                {choices.map((choice) => (
                    <Card
                        key={choice.id}
                        className="choice-card"
                        style={{ '--card-color': choice.color } as React.CSSProperties}
                        onClick={() => onSelect(choice)}
                    >
                        <CardHeader>
                            <CardTitle className="choice-title">{choice.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="choice-content">
                            <div className="choice-icon">{renderIcon(choice.icon, 64)}</div>
                            <p className="choice-description">{choice.description}</p>
                        </CardContent>
                        <CardFooter className="choice-footer">
                            <Button
                                variant="frame"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelect(choice);
                                }}
                            >
                                Choose
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default ChoiceModal;
