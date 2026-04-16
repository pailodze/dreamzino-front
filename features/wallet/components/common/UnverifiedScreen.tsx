"use client";

import { FC } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  onClose: () => void;
}

const UnverifiedScreen: FC<Props> = ({ onClose }) => (
  <div className="flex flex-col items-center gap-6 py-8">
    <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-yellow-500">
        <path d="M12 9v4m0 4h.01M12 3l9.66 16.59A1 1 0 0120.66 21H3.34a1 1 0 01-.86-1.41L12 3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <div className="flex flex-col items-center gap-2 text-center">
      <h3 className="font-alexandria font-semibold text-[18px] text-white">Verification Required</h3>
      <p className="font-montserrat text-[14px] text-secondary-icon">
        Please verify your identity before making a withdrawal. This helps us keep your account secure.
      </p>
    </div>
    <div className="flex flex-col gap-2 w-full">
      <Button variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Lg} fullWidth onClick={onClose}>
        Verify Identity
      </Button>
      <Button variant={ButtonVariantEnum.Ghost} size={ButtonSizeEnum.Md} fullWidth onClick={onClose}>
        Cancel
      </Button>
    </div>
  </div>
);

export default UnverifiedScreen;
