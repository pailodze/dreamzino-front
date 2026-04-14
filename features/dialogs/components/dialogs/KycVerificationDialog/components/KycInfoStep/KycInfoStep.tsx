"use client";

import { FC } from "react";
import KycSecurityIcon from "@/components/ui/icons/KycSecurityIcon";
import IdCardIcon from "@/components/ui/icons/IdCardIcon";
import KycInfoCard from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycInfoCard/KycInfoCard";
import SelfieIcon from "@/components/ui/icons/SelfieIcon";
import KycButton from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycButton/KycButton";

interface IProps {
  onContinue: () => void;
  kycMode?: string | null;
  isLoading?: boolean;
}

const KycInfoStep: FC<IProps> = ({ onContinue, kycMode, isLoading }) => {
  const isSonio = kycMode === "SONIO";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 items-center">
        <KycSecurityIcon />
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-gilroy font-extrabold text-[20px] leading-[24px]">Proof Of Identity</h2>
          <p className="font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99]">
            {isSonio
              ? "You'll go through automated identity verification. Have your valid ID or passport ready. The process includes document scanning and a quick selfie."
              : "To keep our platform secure and compliant, we require all players to complete a quick identity verification (KYC). This process helps us prevent fraud and ensure a safe gaming environment."
            }
          </p>
        </div>
      </div>
      {isSonio ? (
        <>
          <KycInfoCard
            icon={<IdCardIcon color="#FBCE04" width="24" height="24" />}
            title="Have your ID document ready"
            description="You'll scan your passport or ID card using your camera"
          />
          <KycInfoCard
            icon={<SelfieIcon color="#FBCE04" width="24" height="24" />}
            title="Quick selfie verification"
            description="A brief liveness check to confirm your identity"
          />
        </>
      ) : (
        <>
          <KycInfoCard
            icon={<IdCardIcon color="#FBCE04" width="24" height="24" />}
            title="Take a picture of valid Passport or ID"
            description="Your identification document must be fully visible, in focus, and easy to read"
          />
          <KycInfoCard
            icon={<SelfieIcon color="#FBCE04" width="24" height="24" />}
            title="Take a selfie with document"
            description="Your face and identification document must be fully visible and clearly readable in the submitted photo"
          />
        </>
      )}
      <KycButton onPress={onContinue} isDisabled={isLoading}>
        {isLoading ? "Starting..." : "Continue"}
      </KycButton>
    </div>
  );
};

export default KycInfoStep;
