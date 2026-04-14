import { FC } from 'react';

interface CalculationStatProps {
    label: string;
    value: string;
    valueColor?: string;
}

const CalculationStat: FC<CalculationStatProps> = ({ label, value, valueColor = '#F9F9F9' }) => {
    return (
        <div className="flex flex-col items-center gap-1">
            <span className="font-gilroy font-bold text-[12px] leading-[18px] md:text-[14px] md:leading-[18px] text-[#FFFFFF99]">
                {label}
            </span>
            <span
                className="font-gilroy font-bold text-[20px] leading-[30px] md:text-[28px] leading-[32px]"
                style={{ color: valueColor }}
            >
                {value}
            </span>
        </div>
    );
};

export default CalculationStat;