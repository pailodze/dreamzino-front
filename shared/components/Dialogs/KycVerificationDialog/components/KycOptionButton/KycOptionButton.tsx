"use client";

import { FC, ReactNode } from "react";
import { Button } from "@heroui/button";

interface IProps {
  icon: ReactNode;
  label: string;
  onPress: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
}

const KycOptionButton: FC<IProps> = ({ icon, label, onPress, isLoading = false, isDisabled = false }) => {
  return (
    <Button
      type="button"
      onPress={onPress}
      isLoading={isLoading}
      isDisabled={isDisabled}
      className="flex items-center bg-[#FFFFFF0F] justify-start gap-3 p-3 min-h-16 h-16 rounded-[12px]"
    >
      <div className="flex items-center justify-center p-2 bg-[#FFFFFF14] backdrop-blur-[50px] rounded-[8px] w-10 h-10">
        {icon}
      </div>
      <span className="font-gilroy font-medium text-[16px] leading-[24px] text-white">
        {label}
      </span>
    </Button>
  );
};

export default KycOptionButton;
