"use client";

import { FC, ReactNode } from "react";
import { Button } from "@heroui/button";

interface IProps {
  children: ReactNode;
  onPress?: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  type?: "button" | "submit";
}

const KycButton: FC<IProps> = ({
  children,
  onPress,
  isLoading = false,
  isDisabled = false,
  type = "button",
}) => {
  return (
    <Button
      type={type}
      className="w-full bg-primary text-black font-semibold h-12 font-gilroy text-[14px] leading-[24px] rounded-lg"
      
      onPress={() => onPress?.()}
      isLoading={isLoading}
      isDisabled={isDisabled}
    >
      {children}
    </Button>
  );
};

export default KycButton;
