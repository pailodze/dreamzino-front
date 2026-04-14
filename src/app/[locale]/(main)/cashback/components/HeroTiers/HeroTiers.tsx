interface TierData {
    label: string;
    percent: string;
    range: string;
    colors: {
        main: string;
        border: string;
        shadow: string;
        bg: string;
    };
}

const TIERS: TierData[] = [
    {
        label: 'Bronze',
        percent: '10%',
        range: '$100 – $20K',
        colors: {
            main: '#e8a050',
            border: 'rgba(205, 127, 50, 0.7)',
            shadow: 'rgba(205, 127, 50, 0.25)',
            bg: 'linear-gradient(135deg, rgba(205, 127, 50, 0.35) 0%, rgba(139, 90, 43, 0.25) 100%)',
        },
    },
    {
        label: 'Silver',
        percent: '15%',
        range: '$20K – $50K',
        colors: {
            main: '#d0d0d0',
            border: 'rgba(192, 192, 192, 0.6)',
            shadow: 'rgba(192, 192, 192, 0.2)',
            bg: 'linear-gradient(135deg, rgba(192, 192, 192, 0.3) 0%, rgba(128, 128, 128, 0.2) 100%)',
        },
    },
    {
        label: 'Gold',
        percent: '20%',
        range: '$50K+',
        colors: {
            main: '#FBCE04',
            border: 'rgba(251, 206, 4, 0.7)',
            shadow: 'rgba(251, 206, 4, 0.3)',
            bg: 'linear-gradient(135deg, rgba(251, 206, 4, 0.35) 0%, rgba(180, 150, 0, 0.25) 100%)',
        },
    },
];

const HeroTiers = () => {
    return (
        <div className="flex gap-[10px] w-full">
            {TIERS.map((tier) => {
                return (
                    <div
                        key={tier.label}
                        className="flex-1 py-3.5 px-2 rounded-[14px] text-center flex flex-col gap-1 transition-transform hover:-translate-y-1"
                        style={{
                            background: tier.colors.bg,
                            border: `2px solid ${tier.colors.border}`,
                            boxShadow: `0 6px 25px ${tier.colors.shadow}`,
                            backdropFilter: 'blur(10px)',
                        }}
                    >
                        <div className="w-[26px] h-[26px] mx-auto mb-1" style={{ color: tier.colors.main }}>
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        </div>
                        <span
                            className="text-[12px] font-bold uppercase tracking-[1px]"
                            style={{ color: tier.colors.main }}
                        >
                            {tier.label}
                        </span>
                        <span
                            className="font-gilroy font-black text-[30px] leading-none"
                            style={{ color: tier.colors.main }}
                        >
                            {tier.percent}
                        </span>
                        <span className="text-[12px] text-white/50">{tier.range}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default HeroTiers;
