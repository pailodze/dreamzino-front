"use client";

import { FC, useState } from "react";
import { KycDocumentType } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/types/kyc-document-type.type";
import { Button } from "@heroui/button";
import PassportIcon from "@/components/ui/icons/PassportIcon";
import IdCardIcon from "@/components/ui/icons/IdCardIcon";
import clsx from "clsx";
import KycButton from "../KycButton/KycButton";
import KycGoBackButton from "../KycGoBackButton/KycGoBackButton";

interface IProps {
  onSelect: (type: KycDocumentType) => void;
  onBack: () => void;
}

const KycDocumentTypeStep: FC<IProps> = ({ onSelect, onBack }) => {
  const [selectedType, setSelectedType] = useState<KycDocumentType>('passport');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-gilroy font-extrabold text-[20px] leading-[24px] text-white">Choose Document Type</h2>
        <p className="font-gilroy font-medium text-[12px] leading-[16px] text-[#FFFFFF99]">
          please submit following documents to verify your profile
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <Button onPress={() => setSelectedType("passport")} className="w-full h-14 min-h-14 rounded-[12px] flex items-center justify-between p-2 bg-[#FFFFFF14]">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-[8px] p-2 bg-[#FFFFFF14]">
              <PassportIcon width="24" height="24" color="#FBCE04" />
            </div>
            <span className="font-gilroy font-medium text-[16px] leading-[20px]">Passport</span>
          </div>
          <div className="rounded-full p-[3px] bg-transparent border border-[#FFFFFF14]">
            <div className={clsx("rounded-full w-[12px] h-[12px]", {
              'bg-primary': selectedType === "passport",
            })}></div>
          </div>
        </Button>
        <Button onPress={() => setSelectedType("id-card")} className="w-full h-14 min-h-14 rounded-[12px] flex items-center justify-between gap-2 p-2 bg-[#FFFFFF14]">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center rounded-[8px] p-2 bg-[#FFFFFF14]">
              <IdCardIcon width="24" height="24" color="#FBCE04" />
            </div>
            <span className="font-gilroy font-medium text-[16px] leading-[20px]">ID Card</span>
          </div>
          <div className="rounded-full p-[3px] bg-transparent border border-[#FFFFFF14]">
            <div className={clsx("rounded-full w-[12px] h-[12px]", {
              'bg-primary': selectedType === "id-card",
            })}></div>
          </div>
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <KycGoBackButton onPress={onBack} />
        <KycButton onPress={() => onSelect(selectedType)}>Continue</KycButton>
      </div>
    </div>
  );
};

export default KycDocumentTypeStep;
