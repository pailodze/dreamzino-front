export const TIERS = [
    {
        label: 'Bronze',
        percent: '10%',
        range: '$100 - $20K',
        iconType: 'bronze',
        colors: {
            main: '#E8A050',
            border: 'rgba(205, 127, 50, 0.7)',
            shadow: 'rgba(205, 127, 50, 0.25)',
            background: 'linear-gradient(142.95deg, rgba(205, 127, 50, 0.35) 0%, rgba(139, 90, 43, 0.25) 100%)',
        },
    },
    {
        label: 'Silver',
        percent: '15%',
        range: '$20K - $50K',
        iconType: 'silver',
        colors: {
            main: '#D0D0D0',
            border: 'rgba(192, 192, 192, 0.6)',
            shadow: 'rgba(192, 192, 192, 0.2)',
            background: 'linear-gradient(142.95deg, rgba(192, 192, 192, 0.3) 0%, rgba(128, 128, 128, 0.2) 100%)',
        },
    },
    {
        label: 'Gold',
        percent: '20%',
        range: '$50K+',
        iconType: 'gold',
        colors: {
            main: '#FBCE04',
            border: 'rgba(251, 206, 4, 0.7)',
            shadow: 'rgba(251, 206, 4, 0.3)',
            background: 'linear-gradient(142.95deg, rgba(251, 206, 4, 0.35) 0%, rgba(180, 150, 0, 0.25) 100%)',
        },
    },
] as const;

export type TierIconType = typeof TIERS[number]['iconType'];
