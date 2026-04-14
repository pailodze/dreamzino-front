'use client';

import { useEffect, useState, useMemo } from 'react';

const SPARKLE_POSITIONS = [
    { id: 1, left: '15%', size: 14, duration: 7, delay: 0, opacity: 0.7, type: 'star', color: '#FBCE04' },
    { id: 2, left: '22%', size: 10, duration: 9, delay: -3, opacity: 0.5, type: 'orb', color: '#B619A9' },
    { id: 3, left: '35%', size: 16, duration: 8, delay: -5, opacity: 0.6, type: 'star', color: '#ffffff' },
    { id: 4, left: '50%', size: 12, duration: 10, delay: -1, opacity: 0.4, type: 'diamond', color: '#FBCE04' },
    { id: 5, right: '15%', size: 14, duration: 7.5, delay: -4, opacity: 0.7, type: 'star', color: '#B619A9' },
    { id: 6, right: '25%', size: 10, duration: 9.5, delay: -2, opacity: 0.5, type: 'orb', color: '#FBCE04' },
    { id: 7, right: '38%', size: 16, duration: 8.5, delay: -6, opacity: 0.6, type: 'star', color: '#ffffff' },
    { id: 8, left: '45%', size: 12, duration: 11, delay: -7, opacity: 0.4, type: 'diamond', color: '#B619A9' },
] as const;

const StarSVG = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41Z" />
    </svg>
);

const DiamondSVG = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2L22 12L12 22L2 12Z" />
    </svg>
);

const OrbSVG = ({ size, color }: { size: number; color: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8" fill={color} />
    </svg>
);

const FloatingSparkles = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const sparkles = useMemo(() => SPARKLE_POSITIONS.map((pos) => ({ ...pos })), []);

    if (!mounted) return null;

    return (
        <>
            <style jsx global>{`
                @keyframes sparkleFloat {
                    0% { opacity: 0; top: -30px; transform: scale(0.3) rotate(0deg); }
                    5% { opacity: var(--sparkle-opacity); transform: scale(1) rotate(20deg); }
                    50% { transform: scale(0.8) rotate(180deg); }
                    95% { opacity: var(--sparkle-opacity); transform: scale(1) rotate(340deg); }
                    100% { opacity: 0; top: 100%; transform: scale(0.3) rotate(360deg); }
                }
                @keyframes sparklePulse {
                    0%, 100% { filter: brightness(1); }
                    50% { filter: brightness(1.5); }
                }
            `}</style>
            {sparkles.map((sparkle) => (
                <div
                    key={sparkle.id}
                    className="absolute z-[4] flex items-center justify-center pointer-events-none"
                    style={{
                        left: 'left' in sparkle ? sparkle.left : undefined,
                        right: 'right' in sparkle ? sparkle.right : undefined,
                        top: -30,
                        opacity: 0,
                        // @ts-expect-error CSS custom property
                        '--sparkle-opacity': sparkle.opacity,
                        animation: `sparkleFloat ${sparkle.duration}s ease-in-out infinite, sparklePulse ${sparkle.duration / 2}s ease-in-out infinite`,
                        animationDelay: `${sparkle.delay}s`,
                    }}
                >
                    {sparkle.type === 'star' && <StarSVG size={sparkle.size} color={sparkle.color} />}
                    {sparkle.type === 'diamond' && <DiamondSVG size={sparkle.size} color={sparkle.color} />}
                    {sparkle.type === 'orb' && <OrbSVG size={sparkle.size} color={sparkle.color} />}
                </div>
            ))}
        </>
    );
};

export default FloatingSparkles;
