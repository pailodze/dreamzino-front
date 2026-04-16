"use client";

import { FC } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import TextInput from "@/components/ui/inputs/TextInput";
import KycImageUploadField from "@/features/dialogs/components/kyc-verification-dialog/KycImageUploadField";
import { kycIdCardValidation } from "@/features/dialogs/validations/kyc-verification-dialog/kyc-id-card";
import { IKycIdCardFormValues } from "@/features/dialogs/types/kyc-verification-dialog/kyc-id-card-form-values";
import KycButton from "./KycButton";
import KycGoBackButton from "./KycGoBackButton";
import KycWarningSection from "./KycWarningSection";

type ImageField = "idFrontPhotoId" | "idBackPhotoId" | "selfiePhotoId";

interface IProps {
  onSubmit: (data: IKycIdCardFormValues, setError: (field: string, error: { message: string }) => void) => void;
  onImageFieldClick: (field: ImageField, label: string) => void;
  onBack: () => void;
  isLoading: boolean;
  imageValues: {
    idFrontPhotoId: number | null;
    idBackPhotoId: number | null;
    selfiePhotoId: number | null;
  };
}

const KycIdCardForm: FC<IProps> = ({
  onSubmit,
  onImageFieldClick,
  onBack,
  isLoading,
  imageValues,
}) => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { isValid },
  } = useForm({
    resolver: yupResolver(kycIdCardValidation),
    mode: "onChange",
    defaultValues: {
      fullName: '',
      personalIdNumber: '',
  }
  });

  const allImagesUploaded = imageValues.idFrontPhotoId && imageValues.idBackPhotoId && imageValues.selfiePhotoId;

  return (
    <form onSubmit={handleSubmit((data) => onSubmit(data, setError as (field: string, error: { message: string }) => void))} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-gilroy font-extrabold text-white text-[20px] leading-[24px]">
          Fill the following information
        </h2>
        <p className="font-gilroy font-medium text-[12px] leading-[16px] text-[#FFFFFF99]">
          please submit following documents to verify your profile
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <TextInput
          name="fullName"
          control={control}
          label="Full Name"
          inputWrapperClassName="rounded-[8px]"
          size="md"
          labelClassName="fint-gilroy font-semibold text-[14px] leading-[20px]"
        />

        <TextInput
          name="personalIdNumber"
          control={control}
          label="Personal ID Number"
          inputWrapperClassName="rounded-[8px]"
          size="md"
          labelClassName="font-gilroy font-semibold text-[14px] leading-[20px]"
        />

        <div className="flex items-center gap-3 w-full">
          <KycImageUploadField
            label="ID Card Front Side"
            fieldName="idFrontPhotoId"
            photoId={imageValues.idFrontPhotoId}
            onClick={() => onImageFieldClick("idFrontPhotoId", "ID Card Front")}
          />

          <KycImageUploadField
            label="ID Card Back Side"
            fieldName="idBackPhotoId"
            photoId={imageValues.idBackPhotoId}
            onClick={() => onImageFieldClick("idBackPhotoId", "ID Card Back")}
          />
        </div>

        <KycImageUploadField
          label="Selfie With Photo"
          fieldName="selfiePhotoId"
          photoId={imageValues.selfiePhotoId}
          onClick={() => onImageFieldClick("selfiePhotoId", "Selfie with ID")}
        />
        <KycWarningSection />
      </div>

      <div className="flex items-center gap-4">
        <KycGoBackButton onPress={onBack} />
        <KycButton
          type="submit"
          isLoading={isLoading}
          isDisabled={!isValid || !allImagesUploaded}
        >
          Verify Yourself
        </KycButton>
      </div>
    </form>
  );
};

export default KycIdCardForm;
