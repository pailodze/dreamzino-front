"use client";

import { FC } from "react";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { IKycStatus } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-status.interface";
import SecurityOptionCard from "@/app/[locale]/(main)/profile/security/components/SecurityOptionCard/SecurityOptionCard";
import ProfileIcon from "@/components/ui/icons/ProfileIcon";
import VerificationPendingIcon from "@/components/ui/icons/VerificationPendingIcon";
import VerificationSuccessfulIcon from "@/components/ui/icons/VerificationSuccessfulIcon";
import VerificationRejectedIcon from "@/components/ui/icons/VerificationRejectedIcon";
import { useTranslations } from "next-intl";

interface IProps {
  kycStatus: IKycStatus | null;
}

const KycVerificationCard: FC<IProps> = ({ kycStatus }) => {
  const { open } = useDialog();
  const t = useTranslations();

  const handleOpenKycDialog = () => {
    open(DialogsEnum.KycVerificationDialog, {});
  };

  const statusConfig = {
    in_progress: {
      classes: '!bg-primary/[0.04] border border-primary',
      icon: <VerificationPendingIcon />,
      badgeClassName: '!bg-primary/10',
      buttonText: t('security.statusPending'),
      buttonClassName: 'bg-[#FFFFFF1A] !text-[#FFFFFF99] backdrop-blur-[10px] font-gilroy font-semibold text-[14px] leading-[24px]',
      isButtonDisabled: false,
      description: t('security.verifyDescription'),
      title: t('security.verificationPending'),
      descriptionClassName: '',
      onClick: handleOpenKycDialog,
    },
    pending: {
      classes: '!bg-primary/[0.04] border border-primary',
      icon: <VerificationPendingIcon />,
      badgeClassName: '!bg-primary/10',
      buttonText: t('security.statusPending'),
      buttonClassName: 'bg-[#FFFFFF1A] !text-[#FFFFFF99] backdrop-blur-[10px] font-gilroy font-semibold text-[14px] leading-[24px]',
      isButtonDisabled: true,
      description: t('security.verifyDescription'),
      title: t('security.verificationPending'),
      descriptionClassName: '',
      onClick: undefined
    },
    verified: {
      title: t('security.verified'),
      classes: '!bg-greens/[0.04] border border-greens',
      icon: <VerificationSuccessfulIcon />,
      badgeClassName: '!bg-greens/10',
      buttonClassName: 'bg-[#FFFFFF1A] backdrop-blur-[10px] !text-[#FFFFFF99] font-gilroy font-semibold text-[14px] leading-[24px]',
      buttonText: t('security.verified'),
      isButtonDisabled: true,
      description: t('security.verifyDescription'),
      descriptionClassName: '',
      onClick: undefined
    },
    rejected: {
      title: t('security.rejected'),
      classes: '!bg-[#E8364B0A] border border-[#E8364B]',
      icon: <VerificationRejectedIcon />,
      badgeClassName: '!bg-[#E8364B1A]',
      buttonText: t('security.reApply'),
      description: kycStatus?.rejectionReason,
      buttonClassName: '',
      isButtonDisabled: false,
      descriptionClassName: '!text-[#E8364B]',
      onClick: handleOpenKycDialog,
    },
  };

  const getStatusKey = (): keyof typeof statusConfig | null => {
    if (!kycStatus) return null;
    if (kycStatus.verified) return 'verified';
    if (kycStatus.status === 'IN_PROGRESS') return 'in_progress';
    if (kycStatus.status === 'PENDING') return 'pending';
    if (kycStatus.status === 'REJECTED') return 'rejected';
    return null;
  };

  const statusKey = getStatusKey();
  const currentConfig = statusKey ? statusConfig[statusKey] : null;


  return (
    <SecurityOptionCard
      icon={currentConfig?.icon ?? <ProfileIcon color="#FBCE04" />}
      className={currentConfig?.classes}
      badgeClassName={currentConfig?.badgeClassName}
      buttonClassName={currentConfig?.buttonClassName ?? ''}
      isButtonDisabled={currentConfig?.isButtonDisabled ?? false}
      descriptionClassName={currentConfig?.descriptionClassName}
      title={currentConfig?.title ?? t('security.personVerification')}
      description={currentConfig?.description ?? t('security.verifyDescription')}
      buttonText={currentConfig?.buttonText ?? t('security.verifyAccount')}
      onClick={currentConfig?.onClick ?? handleOpenKycDialog}
    />
  );
};

export default KycVerificationCard;
