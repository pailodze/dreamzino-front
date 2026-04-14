'use client'
import ChangePasswordIcon from '@/shared/components/Icons/ChangePasswordIcon'
import React from 'react'
import SecurityOptionCard from '../SecurityOptionCard/SecurityOptionCard'
import { TwoFactorAuthenticationCard } from '../TwoFactorAuthenticationCard/TwoFactorAuthenticationCard'
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook'
import { DialogsEnum } from '@/shared/utils/dialog-manager/types/enums/dialogs-enum'
import EmailVerificationCard from '@/shared/components/EmailVerificationCard/EmailVerificationCard'
import { IKycStatus } from '@/shared/components/Dialogs/KycVerificationDialog/types/interfaces/kyc-status.interface'
import KycVerificationCard from '@/shared/components/KycVerificationCard/KycVerificationCard'
import { useTranslations } from 'next-intl'

interface Props {
    isEmailVerified: boolean;
    email: string;
    kycStatus: IKycStatus | null;
}

const SecurityOptionCards = ({ isEmailVerified, email, kycStatus }: Props) => {
    const { open } = useDialog();
    const t = useTranslations();

    const onPasswordChangeClick = () => {
        open(DialogsEnum.ChangePasswordDialog, {});
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 md:gap-2">
            <KycVerificationCard kycStatus={kycStatus} />
            <EmailVerificationCard
                isEmailVerified={isEmailVerified}
                email={email}
            />
            <TwoFactorAuthenticationCard />
            <SecurityOptionCard
                icon={<ChangePasswordIcon />}
                title={t('security.changePassword')}
                description={t('security.changePasswordDescription')}
                buttonText={t('security.changePassword')}
                onClick={onPasswordChangeClick}
            />
        </div>
    )
}

export default SecurityOptionCards