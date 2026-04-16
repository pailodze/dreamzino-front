"use client";

import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  message?: string;
  onRetry: () => void;
  onClose: () => void;
}

const ErrorScreen: FC<Props> = ({ message = "Something went wrong. Please try again.", onRetry, onClose }) => (
  <div className="flex flex-col items-center gap-6 px-4 py-8">
    <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-red-500">
        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <div className="flex flex-col items-center gap-2 text-center">
      <h3 className="font-alexandria font-semibold text-[18px] text-white">Transaction Failed</h3>
      <p className="font-montserrat text-[14px] text-secondary-icon">{message}</p>
    </div>
    <div className="flex flex-col gap-2 w-full">
      <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Lg} fullWidth onClick={onRetry}>
        Try Again
      </Button>
      <Button variant={ButtonVariantEnum.Ghost} size={ButtonSizeEnum.Md} fullWidth onClick={onClose}>
        Close
      </Button>
    </div>
  </div>
);

export default ErrorScreen;
