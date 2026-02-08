import React, { useState, useEffect, useRef } from 'react';

interface VictoryStarProps {
    isAtMaxBudget: boolean;
}

const STAR_FRAMES = [
    '/ui/pixel_quest/Victory Star/F_UI_TransparentVictoryStarAnimation_1.png',
    '/ui/pixel_quest/Victory Star/F_UI_TransparentVictoryStarAnimation_2.png',
    '/ui/pixel_quest/Victory Star/F_UI_TransparentVictoryStarAnimation_3.png',
    '/ui/pixel_quest/Victory Star/F_UI_TransparentVictoryStarAnimation_4.png',
    '/ui/pixel_quest/Victory Star/F_UI_TransparentVictoryStarAnimation_5.png',
];

const VictoryStar: React.FC<VictoryStarProps> = ({ isAtMaxBudget }) => {
    const [showStar, setShowStar] = useState(false);
    const [frame, setFrame] = useState(0);
    const prevMaxRef = useRef(false);

    // Trigger only on transition from not-max to max
    useEffect(() => {
        if (isAtMaxBudget && !prevMaxRef.current) {
            setShowStar(true);
            setFrame(0);
        }
        prevMaxRef.current = isAtMaxBudget;
    }, [isAtMaxBudget]);

    // Animate through frames then fade out
    useEffect(() => {
        if (!showStar) return;

        const frameTimer = setInterval(() => {
            setFrame(prev => {
                if (prev >= STAR_FRAMES.length - 1) {
                    clearInterval(frameTimer);
                    // Fade out after last frame
                    setTimeout(() => setShowStar(false), 600);
                    return prev;
                }
                return prev + 1;
            });
        }, 150);

        return () => clearInterval(frameTimer);
    }, [showStar]);

    if (!showStar) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '160px',
                height: '160px',
                zIndex: 9999,
                pointerEvents: 'none',
                imageRendering: 'pixelated' as const,
                opacity: frame >= STAR_FRAMES.length - 1 ? 0 : 1,
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            }}
        >
            <img
                src={STAR_FRAMES[frame]}
                alt="Victory!"
                style={{
                    width: '100%',
                    height: '100%',
                    imageRendering: 'pixelated' as const,
                    filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.8))',
                }}
            />
        </div>
    );
};

export default VictoryStar;
