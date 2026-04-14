'use client';

import { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';

const CRYPTO_ICONS = [
    '/icons/crypto/btc.svg',
    '/icons/crypto/eth.svg',
    '/icons/crypto/usdt.svg',
    '/icons/crypto/ltc.svg',
    '/icons/crypto/trx.svg',
    '/icons/crypto/doge.svg',
    '/icons/crypto/bnb.svg',
    '/icons/crypto/sol.svg',
    '/icons/crypto/xrp.svg',
    '/icons/crypto/usdc.svg',
];

const COIN_POSITIONS = [
    // Left side coins
    { id: 1, left: '2%', size: 36, duration: 9, delay: 0 },
    { id: 2, left: '8%', size: 30, duration: 10, delay: -7 },
    { id: 3, left: '4%', size: 26, duration: 8, delay: -3 },
    { id: 4, left: '12%', size: 34, duration: 9.5, delay: -5 },
    { id: 9, left: '6%', size: 24, duration: 11, delay: -2 },
    { id: 11, left: '3%', size: 28, duration: 8.5, delay: -6 },
    // Right side coins
    { id: 5, right: '2%', size: 36, duration: 9.2, delay: -1 },
    { id: 6, right: '9%', size: 30, duration: 10.2, delay: -4 },
    { id: 7, right: '5%', size: 26, duration: 8.3, delay: -6.5 },
    { id: 8, right: '13%', size: 34, duration: 9.8, delay: -2.5 },
    { id: 10, right: '7%', size: 24, duration: 10.5, delay: -8 },
    { id: 12, right: '3%', size: 28, duration: 8.8, delay: -4.5 },
];

const FallingCoins = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Randomize icons for each coin position
    const coins = useMemo(() => {
        const shuffled = [...CRYPTO_ICONS].sort(() => Math.random() - 0.5);
        return COIN_POSITIONS.map((pos, index) => ({
            ...pos,
            icon: shuffled[index % shuffled.length],
        }));
    }, []);

    if (!mounted) return null;

    return (
        <>
            <style jsx global>{`
                @keyframes coinFall {
                    0% {
                        top: -70px;
                        opacity: 0;
                        transform: rotate(0deg);
                    }
                    2% {
                        opacity: 1;
                    }
                    98% {
                        opacity: 1;
                    }
                    100% {
                        top: 100%;
                        opacity: 0;
                        transform: rotate(360deg);
                    }
                }
            `}</style>
            {coins.map((coin) => (
                <div
                    key={coin.id}
                    className="absolute z-[5] rounded-full flex items-center justify-center"
                    style={{
                        width: coin.size,
                        height: coin.size,
                        left: coin.left,
                        right: coin.right,
                        top: -70,
                        opacity: 0,
                        animation: `coinFall ${coin.duration}s linear infinite`,
                        animationDelay: `${coin.delay}s`,
                    }}
                >
                    <Image
                        src={coin.icon}
                        alt="crypto"
                        width={coin.size}
                        height={coin.size}
                    />
                </div>
            ))}
        </>
    );
};

export default FallingCoins;
