import { Button } from "@heroui/button";
import { FC } from "react";

interface Props {
    label: string;
    onPress: () => void;
}

const PercentageButton: FC<Props> = ({ label, onPress }) => {
    return (
        <Button
            type="button"
            onPress={onPress}
            className="flex flex-1 items-center justify-center min-w-0 gap-1 min-h-[42px] rounded-[8px] py-3 px-4 bg-elevation-dark text-[#FFFFFFCC] font-medium font-gilroy text-[14px] leading-[18px]"
        >
            {label}
        </Button>
    );
};

export default PercentageButton;
