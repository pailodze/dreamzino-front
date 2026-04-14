import { FC } from 'react';

interface CalculationOperatorProps {
    operator: string;
}

const CalculationOperator: FC<CalculationOperatorProps> = ({ operator }) => {
    return (
        <span className="font-gilroy font-bold text-[20px] leading-[24px] md:text-[24px] md:leading-[28px] text-[#FFFFFF99]">
            {operator}
        </span>
    );
};

export default CalculationOperator;
