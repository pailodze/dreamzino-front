"use client";

import { FC, useEffect, useState } from "react";
import { addToast } from "@heroui/toast";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import { IDialogProps } from "@/types/dialog-props";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { submitIdCardKyc, submitPassportKyc, getKycMode, getKycStatus, createSonioSession } from "@/features/profile/actions";
import { KycStep } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/types/kyc-step.type";
import { KycDocumentType } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/types/kyc-document-type.type";
import { IKycIdCardFormValues } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-id-card-form-values.interface";
import { IKycPassportFormValues } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-passport-form-values.interface";
import KycInfoStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycInfoStep/KycInfoStep";
import KycDocumentTypeStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycDocumentTypeStep/KycDocumentTypeStep";
import KycIdCardForm from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycIdCardForm/KycIdCardForm";
import KycPassportForm from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycPassportForm/KycPassportForm";
import KycPendingStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycPendingStep/KycPendingStep";
import KycImageUploadStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycImageUploadStep/KycImageUploadStep";
import KycSonioIframeStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycSonioIframeStep/KycSonioIframeStep";
import KycSonioProcessingStep from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycSonioProcessingStep/KycSonioProcessingStep";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";

type IdCardImageField = "idFrontPhotoId" | "idBackPhotoId" | "selfiePhotoId";
type PassportImageField = "passportPhotoId" | "selfiePhotoId";

interface IImageUploadState {
  isActive: boolean;
  field: string | null;
  label: string;
}

interface KycVerificationDialogProps extends IDialogProps {
  onComplete?: () => void;
  initialStep?: KycStep;
}

const KycVerificationDialog: FC<KycVerificationDialogProps> = (props) => {
  const { initialStep = "info" } = props;
  const { close } = useDialog();
  const [step, setStep] = useState<KycStep>(initialStep);
  const [documentType, setDocumentType] = useState<KycDocumentType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasTrackedKycStarted, setHasTrackedKycStarted] = useState(false);
  const [kycMode, setKycMode] = useState<string | null>(null);
  const [kycModeLoading, setKycModeLoading] = useState(true);
  const [sonioStartUrl, setSonioStartUrl] = useState<string | null>(null);

  // Fetch KYC mode and check for existing in-progress session when dialog opens
  useEffect(() => {
    if (props.isOpen) {
      setKycModeLoading(true);

      Promise.all([getKycMode(), getKycStatus()])
        .then(([modeRes, statusRes]) => {
          const mode = modeRes.ok && modeRes.data ? modeRes.data.mode : "MANUAL";
          setKycMode(mode);

          // Resume existing in-progress Sonio session
          if (
            statusRes.ok &&
            statusRes.data &&
            statusRes.data.status === "IN_PROGRESS" &&
            statusRes.data.provider === "SONIO" &&
            statusRes.data.sonioStartUrl
          ) {
            setSonioStartUrl(statusRes.data.sonioStartUrl);
            setStep("sonio-iframe");
          }
        })
        .catch(() => {
          setKycMode("MANUAL");
        })
        .finally(() => {
          setKycModeLoading(false);
        });
    }
  }, [props.isOpen]);

  // Track kyc_started when dialog opens
  if (props.isOpen && !hasTrackedKycStarted) {
    setHasTrackedKycStarted(true);
    gtag.capture('kyc_started', {});
    amp.capture('kyc_started', {});
  }

  const [imageUpload, setImageUpload] = useState<IImageUploadState>({
    isActive: false,
    field: null,
    label: "",
  });

  const [idCardImages, setIdCardImages] = useState({
    idFrontPhotoId: null as number | null,
    idBackPhotoId: null as number | null,
    selfiePhotoId: null as number | null,
  });

  const [passportImages, setPassportImages] = useState({
    passportPhotoId: null as number | null,
    selfiePhotoId: null as number | null,
  });

  const isSonio = kycMode === "SONIO";

  const handleContinueFromInfo = async () => {
    if (isSonio) {
      setIsLoading(true);
      const res = await createSonioSession();

      if (res.ok && res.data) {
        setSonioStartUrl(res.data.startUrl);
        gtag.capture('kyc_submitted', { document_type: 'sonio' });
        amp.capture('kyc_submitted', { document_type: 'sonio' });
        setStep("sonio-iframe");
      } else {
        // Track Sonio session creation failure
        gtag.capture('kyc_failed', { document_type: 'sonio', error: 'session_creation_failed' });
        amp.capture('kyc_failed', { document_type: 'sonio', error: 'session_creation_failed' });

        addToast({
          title: res.message || "Failed to start verification session",
          color: "danger",
        });
      }
      setIsLoading(false);
    } else {
      setStep("document-type");
    }
  };

  const handleSelectDocumentType = (type: KycDocumentType) => {
    setDocumentType(type);
    setStep("form");
  };

  const handleIdCardImageFieldClick = (field: IdCardImageField, label: string) => {
    setImageUpload({ isActive: true, field, label });
  };

  const handlePassportImageFieldClick = (field: PassportImageField, label: string) => {
    setImageUpload({ isActive: true, field, label });
  };

  const handleImageUploaded = (photoId: number) => {
    if (!imageUpload.field) return;

    if (documentType === "id-card") {
      setIdCardImages((prev) => ({
        ...prev,
        [imageUpload.field as IdCardImageField]: photoId,
      }));
    } else {
      setPassportImages((prev) => ({
        ...prev,
        [imageUpload.field as PassportImageField]: photoId,
      }));
    }

    setImageUpload({ isActive: false, field: null, label: "" });
  };

  const handleCancelImageUpload = () => {
    setImageUpload({ isActive: false, field: null, label: "" });
  };

  const handleSonioComplete = () => {
    setStep("sonio-processing");
  };

  const handleSonioError = () => {
    addToast({
      title: "Verification encountered an error. Please try again.",
      color: "danger",
    });
    setStep("info");
  };

  const handleSonioStatusUpdate = (status: string) => {
    // Status update handled by processing step — dialog can close
  };

  const handleIdCardSubmit = async (data: IKycIdCardFormValues, setError?: (field: string, error: { message: string }) => void) => {
    if (
      !idCardImages.idFrontPhotoId ||
      !idCardImages.idBackPhotoId ||
      !idCardImages.selfiePhotoId
    ) {
      addToast({
        title: "Please upload all required photos",
        color: "danger",
      });
      return;
    }

    setIsLoading(true);
    const res = await submitIdCardKyc({
      fullName: data.fullName,
      personalIdNumber: data.personalIdNumber,
      idFrontPhotoId: idCardImages.idFrontPhotoId,
      idBackPhotoId: idCardImages.idBackPhotoId,
      selfiePhotoId: idCardImages.selfiePhotoId,
    });

    if (res.ok) {
      gtag.capture('kyc_submitted', {
        document_type: 'id_card',
      });
      amp.capture('kyc_submitted', {
        document_type: 'id_card',
      });
      setStep("pending");
    } else {
      // Track ID card submission failure
      const errorMsg = (res as { message?: string }).message || 'submission_failed';
      gtag.capture('kyc_failed', { document_type: 'id_card', error: errorMsg });
      amp.capture('kyc_failed', { document_type: 'id_card', error: errorMsg });

      const errors = res.errors as Record<string, string[]> | undefined;
      if (errors && setError) {
        Object.entries(errors).forEach(([field, messages]) => {
          if (messages?.length) {
            setError(field, { message: messages[0] });
          }
        });
      } else {
        addToast({
          title: "Failed to submit verification",
          color: "danger",
        });
      }
    }
    setIsLoading(false);
  };

  const handlePassportSubmit = async (data: IKycPassportFormValues, setError?: (field: string, error: { message: string }) => void) => {
    if (!passportImages.passportPhotoId || !passportImages.selfiePhotoId) {
      addToast({
        title: "Please upload all required photos",
        color: "danger",
      });
      return;
    }

    setIsLoading(true);
    const res = await submitPassportKyc({
      fullName: data.fullName,
      personalIdNumber: data.personalIdNumber,
      passportPhotoId: passportImages.passportPhotoId,
      selfiePhotoId: passportImages.selfiePhotoId,
    });

    if (res.ok) {
      gtag.capture('kyc_submitted', {
        document_type: 'passport',
      });
      amp.capture('kyc_submitted', {
        document_type: 'passport',
      });
      setStep("pending");
    } else {
      // Track passport submission failure
      const errorMsg = (res as { message?: string }).message || 'submission_failed';
      gtag.capture('kyc_failed', { document_type: 'passport', error: errorMsg });
      amp.capture('kyc_failed', { document_type: 'passport', error: errorMsg });

      const errors = res.errors as Record<string, string[]> | undefined;
      if (errors && setError) {
        Object.entries(errors).forEach(([field, messages]) => {
          if (messages?.length) {
            setError(field, { message: messages[0] });
          }
        });
      } else {
        addToast({
          title: "Failed to submit verification",
          color: "danger",
        });
      }
    }
    setIsLoading(false);
  };

  const handleClose = () => {
    close(props.id);
    if ((step === "pending" || step === "sonio-processing") && props.onComplete) {
      setTimeout(() => {
        props.onComplete?.();
      }, 350);
    }
  };

  const handleBackToDocumentType = () => {
    setStep("document-type");
  };

  const handleBackToInfo = () => {
    setStep("info");
  };

  const totalSteps = isSonio ? 2 : 3;

  const getCurrentStepNumber = (): number => {
    switch (step) {
      case "info":
        return 1;
      case "document-type":
      case "form":
        return 2;
      case "sonio-iframe":
      case "sonio-processing":
        return isSonio ? 2 : 3;
      case "pending":
        return 3;
      default:
        return 1;
    }
  };

  const getStepClass = (stepNumber: number): string => {
    const currentStep = getCurrentStepNumber();
    if (stepNumber <= currentStep) {
      return "bg-primary";
    }
    return "bg-[#FFFFFF14]";
  };

  const renderImageUpload = () => {
    if (!imageUpload.isActive || !imageUpload.field) return null;

    return (
      <KycImageUploadStep
        label={imageUpload.label}
        fieldName={imageUpload.field}
        onImageUploaded={handleImageUploaded}
        onCancel={handleCancelImageUpload}
      />
    );
  };

  const renderContent = () => {
    switch (step) {
      case "info":
        return <KycInfoStep onContinue={handleContinueFromInfo} kycMode={kycMode} isLoading={kycModeLoading || isLoading} />;
      case "sonio-iframe":
        return sonioStartUrl ? (
          <KycSonioIframeStep
            startUrl={sonioStartUrl}
            onComplete={handleSonioComplete}
            onError={handleSonioError}
          />
        ) : null;
      case "sonio-processing":
        return (
          <KycSonioProcessingStep
            onStatusUpdate={handleSonioStatusUpdate}
            onClose={handleClose}
          />
        );
      case "document-type":
        return <KycDocumentTypeStep onSelect={handleSelectDocumentType} onBack={handleBackToInfo} />;
      case "form":
        if (documentType === "id-card") {
          return (
            <div className={imageUpload.isActive ? "hidden" : ""}>
              <KycIdCardForm
                onSubmit={handleIdCardSubmit}
                onImageFieldClick={handleIdCardImageFieldClick}
                onBack={handleBackToDocumentType}
                isLoading={isLoading}
                imageValues={idCardImages}
              />
            </div>
          );
        }
        return (
          <div className={imageUpload.isActive ? "hidden" : ""}>
            <KycPassportForm
              onSubmit={handlePassportSubmit}
              onImageFieldClick={handlePassportImageFieldClick}
              onBack={handleBackToDocumentType}
              isLoading={isLoading}
              imageValues={passportImages}
            />
          </div>
        );
      case "pending":
        return <KycPendingStep onClose={handleClose} />;
      default:
        return null;
    }
  };

  return (
    <Dialog title={'Verification'} {...props} isDismissable placement="center" className="max-w-[392px] !rounded-[16px]" classNames={{
      body: "!gap-5",
    }}>
      <div className="flex items-center gap-2 w-full">
        {Array.from({ length: totalSteps }, (_, i) => (
          <div
            key={i}
            className={`flex-1 h-[2px] ${getStepClass(i + 1)} rounded-[2px]`}
          />
        ))}
      </div>
      {renderImageUpload()}
      {renderContent()}
    </Dialog>
  );
};

export default KycVerificationDialog;
