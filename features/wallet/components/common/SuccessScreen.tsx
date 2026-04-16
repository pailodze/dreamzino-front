"use client";

import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  title?: string;
  message?: string;
  txnRef?: string | null;
  onClose: () => void;
}

const SuccessScreen: FC<Props> = ({ title = "Success!", message = "Your transaction has been processed.", txnRef, onClose }) => (
  <div className="flex flex-col items-center gap-6 px-4 py-8">
    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-green-500">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <div className="flex flex-col items-center gap-2 text-center">
      <h3 className="font-alexandria font-semibold text-[18px] text-white">{title}</h3>
      <p className="font-montserrat text-[14px] text-secondary-icon">{message}</p>
      {txnRef && (
        <p className="font-montserrat text-[12.8px] text-secondary-divider">Ref: {txnRef}</p>
      )}
    </div>
    <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Lg} fullWidth onClick={onClose}>
      Close
    </Button>
  </div>
);

export default SuccessScreen;
