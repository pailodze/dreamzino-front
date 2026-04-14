const MinIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const MaxIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const ClockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
        <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const INFO_ITEMS = [
    {
        Icon: MinIcon,
        label: 'Min',
        value: '$10',
        bgColor: 'rgba(14, 204, 104, 0.25)',
        iconColor: '#0ECC68',
    },
    {
        Icon: MaxIcon,
        label: 'Max',
        value: '$30,000',
        bgColor: 'rgba(245, 132, 31, 0.25)',
        iconColor: '#F5841F',
    },
    {
        Icon: ClockIcon,
        label: 'Daily',
        value: '00:00-23:59 UTC',
        bgColor: 'rgba(59, 130, 246, 0.25)',
        iconColor: '#3b82f6',
    },
];

const HeroInfoBox = () => {
    return (
        <div
            className="flex items-center justify-between px-5 py-3 rounded-[12px] w-full"
            style={{
                background: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
            }}
        >
            {INFO_ITEMS.map((item, index) => {
                const { Icon } = item;
                return (
                    <div key={item.label} className="flex items-center gap-2">
                        {index > 0 && <div className="w-px h-8 bg-white/15 mr-2" />}
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: item.bgColor, color: item.iconColor }}
                        >
                            <Icon />
                        </div>
                        <div className="text-left">
                            <div className="text-[12px] text-white/50 uppercase">{item.label}</div>
                            <div className="text-[13px] font-extrabold text-white">{item.value}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default HeroInfoBox;
