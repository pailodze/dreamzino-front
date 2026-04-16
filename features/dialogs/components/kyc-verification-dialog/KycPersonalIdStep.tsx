"use client";

import { FC } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import TextInput from "@/components/ui/inputs/TextInput";
import { kycPersonalIdValidation } from "@/features/dialogs/validations/kyc-verification-dialog/kyc-personal-id";
import KycButton from "./KycButton";
import KycGoBackButton from "./KycGoBackButton";

interface IProps {
  onSubmit: (personalIdNumber: string, setError: (field: string, error: { message: string }) => void) => void;
  onBack: () => void;
  isLoading: boolean;
}

const KycPersonalIdStep: FC<IProps> = ({ onSubmit, onBack, isLoading }) => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { isValid },
  } = useForm({
    resolver: yupResolver(kycPersonalIdValidation),
    mode: "onChange",
  });

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data.personalIdNumber, setError as (field: string, error: { message: string }) => void))} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-gilroy font-extrabold text-white text-[20px] leading-[24px]">
          Enter your Personal ID Number
        </h2>
        <p className="font-gilroy font-medium text-[12px] leading-[16px] text-[#FFFFFF99]">
          Please enter the ID number from your document. This will be verified against your scanned document.
        </p>
      </div>

      <TextInput
        name="personalIdNumber"
        control={control}
        label="Personal ID Number"
        inputWrapperClassName="rounded-[8px]"
        size="md"
        labelClassName="font-gilroy font-semibold text-[14px] leading-[20px]"
      />

      <div className="flex items-center gap-4">
        <KycGoBackButton onPress={onBack} />
        <KycButton
          type="submit"
          isLoading={isLoading}
          isDisabled={!isValid}
        >
          {isLoading ? "Starting..." : "Continue"}
        </KycButton>
      </div>
    </form>
  );
};

export default KycPersonalIdStep;
