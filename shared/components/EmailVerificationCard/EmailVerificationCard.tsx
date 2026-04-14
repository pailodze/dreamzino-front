"use client";

import { FC } from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import SecurityOptionCard from "@/app/[locale]/(main)/profile/security/components/SecurityOptionCard/SecurityOptionCard";
import SecurityVerifyEmailIcon from "../Icons/SecurityVerifyEmailIcon";
import VerificationSuccessfulIcon from "../Icons/VerificationSuccessfulIcon";
import { useTranslations } from "next-intl";

interface IProps {
  isEmailVerified: boolean;
  email: string;
}

const EmailVerificationCard: FC<IProps> = ({ isEmailVerified, email }) => {
  const { open } = useDialog();
  const t = useTranslations();

  const handleOpenEmailVerificationDialog = () => {
    open(DialogsEnum.EmailVerificationDialog, { email });
  };

  const statusConfig = {
    verified: {
      title: t('security.emailVerified'),
      classes: "!bg-greens/[0.04] border border-greens",
      icon: <VerificationSuccessfulIcon />,
      badgeClassName: "!bg-greens/10",
      buttonClassName: "bg-[#FFFFFF1A] backdrop-blur-[10px] !text-[#FFFFFF99] font-gilroy font-semibold text-[14px] leading-[24px]",
      buttonText: t('security.verified'),
      isButtonDisabled: true,
      description: t('security.verifyDescription'),
      descriptionClassName: "",
      onClick: undefined,
    },
  };

  const currentConfig = isEmailVerified ? statusConfig.verified : null;

  return (
    <SecurityOptionCard
      icon={currentConfig?.icon ?? <SecurityVerifyEmailIcon />}
      className={currentConfig?.classes}
      badgeClassName={currentConfig?.badgeClassName}
      buttonClassName={currentConfig?.buttonClassName ?? ""}
      isButtonDisabled={currentConfig?.isButtonDisabled ?? false}
      descriptionClassName={currentConfig?.descriptionClassName}
      title={currentConfig?.title ?? t('security.emailVerification')}
      description={currentConfig?.description ?? t('security.twoFactorDescription')}
      buttonText={currentConfig?.buttonText ?? t('security.verifyEmail')}
      onClick={currentConfig?.onClick ?? handleOpenEmailVerificationDialog}
    />
  );
};

export default EmailVerificationCard;
