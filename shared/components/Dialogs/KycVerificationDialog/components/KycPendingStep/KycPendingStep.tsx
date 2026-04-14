"use client";

import { FC } from "react";
import KycSecurityIcon from "@/shared/components/Icons/KycSecurityIcon";
import KycButton from "../KycButton/KycButton";

interface IProps {
  onClose: () => void;
}

const KycPendingStep: FC<IProps> = ({ onClose }) => {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center flex-col gap-3 w-full">
        <KycSecurityIcon />
        <h2 className="font-gilroy font-bold text-[20px] leading-[24px] text-white">
          Step 3/3 Pending
        </h2>
        <p className="font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99]">
          We’re currently reviewing your information. You’ll be notified as soon as the process is complete.
        </p>
      </div>
      <KycButton
        onPress={onClose}
      >
        Got It
      </KycButton>
    </div>
  );
};

export default KycPendingStep;
