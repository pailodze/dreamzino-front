import { FC } from "react";

interface FieldGroupProps {
    label: string;
    value: string;
    valueClassName?: string;
}

const FieldGroup: FC<FieldGroupProps> = ({ label, value, valueClassName }) => (
    <div className="flex items-center justify-between">
        <span className="font-gilroy font-medium text-[12px] leading-[20px] text-[#FFFFFF]">
            {label}
        </span>
        <span className={`font-gilroy font-semibold text-[14px] leading-[20px] text-white ${valueClassName ?? ""}`}>
            {value}
        </span>
    </div>
);

export default FieldGroup;
