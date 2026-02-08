import React, { useState, useEffect } from 'react';
import './CustomCursor.css';

const CustomCursor: React.FC = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointer, setIsPointer] = useState(false);
    const [isGrabbing, setIsGrabbing] = useState(false);
    const [isAltHeld, setIsAltHeld] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updatePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
            setIsVisible(true);
            setIsAltHeld(e.altKey);
        };

        const updateCursorType = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            setIsAltHeld(e.altKey);

            // Check if hovering over clickable elements (nodes, buttons, cards, links)
            const isClickable =
                target.closest('button') ||
                target.closest('[data-slot="button"]') ||
                target.closest('[data-slot="card"]') ||
                target.closest('.skill-node-wrapper') ||
                target.closest('.choice-card') ||
                target.closest('a') ||
                target.closest('[role="button"]') ||
                target.closest('.edit-mode-toggle') ||
                target.closest('.custom-names-button') ||
                target.closest('.class-selector');

            setIsPointer(!!isClickable);
        };

        const handleMouseDown = (e: MouseEvent) => {
            if (e.button === 1 || (e.button === 0 && e.altKey)) {
                setIsGrabbing(true);
            }
        };
        const handleMouseUp = () => setIsGrabbing(false);
        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Alt') setIsAltHeld(true);
        };
        const handleKeyUp = (e: KeyboardEvent) => {
            if (e.key === 'Alt') setIsAltHeld(false);
        };

        // Prevent default context menu to avoid cursor flash
        const handleContextMenu = (e: MouseEvent) => {
            e.preventDefault();
        };

        document.addEventListener('mousemove', updatePosition);
        document.addEventListener('mouseover', updateCursorType);
        document.addEventListener('mousedown', handleMouseDown);
        document.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);
        document.addEventListener('contextmenu', handleContextMenu);

        return () => {
            document.removeEventListener('mousemove', updatePosition);
            document.removeEventListener('mouseover', updateCursorType);
            document.removeEventListener('mousedown', handleMouseDown);
            document.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('keyup', handleKeyUp);
            document.removeEventListener('contextmenu', handleContextMenu);
        };
    }, []);

    const getEmoji = () => {
        if (isGrabbing) return '✊';
        if (isAltHeld) return '✋';
        if (isPointer) return '👆';
        return '👁️';
    };

    if (!isVisible) return null;

    return (
        <div
            className="custom-cursor"
            style={{
                left: position.x,
                top: position.y,
            }}
        >
            {getEmoji()}
        </div>
    );
};

export default CustomCursor;
