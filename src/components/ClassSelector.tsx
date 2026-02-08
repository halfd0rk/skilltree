import React from 'react';
import { classes } from '../classData';
import './ClassSelector.css';

interface ClassSelectorProps {
    selectedClassId: string;
    onSelectClass: (classId: string) => void;
}

const ClassSelector: React.FC<ClassSelectorProps> = ({ selectedClassId, onSelectClass }) => {
    return (
        <div className="class-selector">
            {classes.map((classDef) => (
                <button
                    key={classDef.id}
                    className={`class-button ${selectedClassId === classDef.id ? 'selected' : ''}`}
                    onClick={() => onSelectClass(classDef.id)}
                    title={classDef.name}
                    style={{
                        '--class-color': classDef.color
                    } as React.CSSProperties}
                >
                    <span className="class-icon">{classDef.icon}</span>
                </button>
            ))}
        </div>
    );
};

export default ClassSelector;
