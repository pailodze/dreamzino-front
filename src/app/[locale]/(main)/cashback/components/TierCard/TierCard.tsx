import { FC, ReactNode } from 'react';

type TierCardSize = 'sm' | 'lg';

interface TierCardProps {
    icon: ReactNode;
    label: string;
    percent: string;
    range: string;
    colors: {
        main: string;
        border: string;
        shadow: string;
        background: string;
    };
    size?: TierCardSize;
}

const sizeStyles = {
    sm: {
        container: 'gap-2 py-[26px] px-[22px] rounded-[12px]',
        label: 'text-[14px] leading-[18px]',
        percent: 'text-[48px] leading-[52px]',
        range: 'text-[14px] leading-[18px]',
    },
    lg: {
        container: 'gap-1 py-3.5 px-2 rounded-[14px]',
        label: 'text-[12px] leading-[16px] md:text-[14px] md:leading-[18px]',
        percent: 'text-[28px] leading-[32px] md:text-[32px] md:leading-[36px]',
        range: 'text-[12px] leading-[16px] md:text-[14px] md:leading-[18px]',
    },
};

const TierCard: FC<TierCardProps> = ({ icon, label, percent, range, colors, size = 'lg' }) => {
    const styles = sizeStyles[size];

    return (
        <div
            className={`flex flex-col items-center border-2 flex-1 cursor-pointer transition-transform duration-200 hover:-translate-y-1 h-full ${styles.container}`}
            style={{
                borderColor: colors.border,
                boxShadow: `0px 6px 25px ${colors.shadow}`,
                backdropFilter: 'blur(5px)',
                background: colors.background,
            }}
        >
            <div style={{ color: colors.main }}>
                {icon}
            </div>
            <span
                className={`font-gilroy font-bold uppercase ${styles.label}`}
                style={{ color: colors.main }}
            >
                {label}
            </span>
            <span
                className={`font-gilroy font-bold ${styles.percent}`}
                style={{ color: colors.main }}
            >
                {percent}
            </span>
            <div className={`font-gilroy font-bold text-[#FFFFFF80] ${styles.range}`}>
                {range}
            </div>
        </div>
    );
};

export default TierCard;
