'use client'
import ChangePasswordIcon from '@/components/ui/icons/ChangePasswordIcon'
import React from 'react'
import SecurityOptionCard from '../SecurityOptionCard/SecurityOptionCard'
import { TwoFactorAuthenticationCard } from '../TwoFactorAuthenticationCard/TwoFactorAuthenticationCard'
import { useDialog } from '@/features/dialogs/hooks/use-dialog'
import { DialogsEnum } from '@/types/dialogs'
import EmailVerificationCard from '@/features/verification/components/email-verification-card/EmailVerificationCard'
import { IKycStatus } from '@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-status.interface'
import KycVerificationCard from '@/features/kyc/components/kyc-verification-card/KycVerificationCard'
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