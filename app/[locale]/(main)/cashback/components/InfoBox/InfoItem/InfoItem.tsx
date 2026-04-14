import { FC } from 'react';

type InfoItemSize = 'sm' | 'lg';

interface InfoItemProps {
    label: string;
    value: string;
    size?: InfoItemSize;
}

const sizeStyles = {
    sm: {
        container: 'gap-0',
        label: 'text-[14px] leading-[18px]',
        value: 'text-[16px] leading-[20px]',
    },
    lg: {
        container: 'gap-1',
        label: 'text-[12px] leading-[16px] md:text-[16px] md:leading-[20px]',
        value: 'text-[14px] leading-[18px] md:text-[24px] md:leading-[28px]',
    },
};

const InfoItem: FC<InfoItemProps> = ({ label, value, size = 'lg' }) => {
    const styles = sizeStyles[size];

    return (
        <div className={`flex flex-col items-start ${styles.container}`}>
            <span className={`font-gilroy font-bold text-[#FFFFFF80] ${styles.label}`}>
                {label}
            </span>
            <span className={`font-gilroy font-bold ${styles.value}`}>
                {value}
            </span>
        </div>
    );
};

export default InfoItem;