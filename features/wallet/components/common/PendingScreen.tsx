"use client";

import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  onClose: () => void;
}

const PendingScreen: FC<Props> = ({ onClose }) => (
  <div className="flex flex-col items-center gap-6 px-4 py-8">
    <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-yellow-500 animate-spin">
        <path d="M12 2v4m0 12v4m10-10h-4M6 12H2m15.07-7.07l-2.83 2.83M9.76 14.24l-2.83 2.83m0-10.14l2.83 2.83m4.48 4.48l2.83 2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
    <div className="flex flex-col items-center gap-2 text-center">
      <h3 className="font-alexandria font-semibold text-[18px] text-white">Processing</h3>
      <p className="font-montserrat text-[14px] text-secondary-icon">Your transaction is being processed. This may take a few moments.</p>
    </div>
    <Button variant={ButtonVariantEnum.Ghost} size={ButtonSizeEnum.Md} fullWidth onClick={onClose}>
      Return to Casino
    </Button>
  </div>
);

export default PendingScreen;
