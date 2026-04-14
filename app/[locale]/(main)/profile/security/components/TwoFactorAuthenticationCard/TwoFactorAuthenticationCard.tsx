
'use client'
import React from 'react'
import SecurityOptionCard from '../SecurityOptionCard/SecurityOptionCard'
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook'
import { DialogsEnum } from '@/shared/utils/dialog-manager/types/enums/dialogs-enum';
import { useTranslations } from 'next-intl';

export const TwoFactorAuthenticationCard = () => {
    const { open } = useDialog();
    const t = useTranslations();

    const onClick = () => {
        open(DialogsEnum.SetTwoFactorAuthenticationDialog, {});
    }

    return (
        <SecurityOptionCard
            onClick={onClick}
            icon={null}
            badgeText="2FA"
            title={t('security.twoFactorAuthentication')}
            description={t('security.twoFactorDescription')}
            buttonText={t('security.enable2fa')}
        />
    )
}
