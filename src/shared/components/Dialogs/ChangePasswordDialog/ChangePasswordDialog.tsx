'use client'
import { IDialogProps } from '@/shared/types/interfaces/dialog-props.interface'
import React, { FC, useState } from 'react'
import Dialog from '../Dialog'
import PasswordInput from '../AuthDialog/components/PasswordInput/PasswordInput'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Button } from '@heroui/button'
import { userService } from '@/shared/services/user.service'
import { addToast } from '@heroui/toast'
import { useTranslations } from 'next-intl'
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook'
import { changePasswordFormValidation } from '@/shared/validations/change-password-form.validation'
import { IChangePasswordForm } from '@/shared/types/interfaces/change-password-form.interface'

const ChangePasswordDialog: FC<IDialogProps> = (props) => {
    const [isLoading, setIsLoading] = useState(false);
    const { close } = useDialog();
    const { control, handleSubmit, formState, reset, watch } = useForm<IChangePasswordForm>({
        resolver: yupResolver(changePasswordFormValidation),
        mode: 'all',
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            newPasswordConfirmation: '',
        },
    });

    const t = useTranslations();

    const onSubmit = async (data: IChangePasswordForm) => {
        setIsLoading(true);
        const res = await userService.changePassword(data);

        addToast({
            title: res.ok
                ? t('auth.passwordSuccessfullyChanged')
                : t('auth.currentPasswordInvalid'),
            color: res.ok ? 'success' : 'danger',
        });

        if (res.ok) {
            reset({
                currentPassword: '',
                newPassword: '',
                newPasswordConfirmation: '',
            });
            close(props.id);
        }
        setIsLoading(false);
    };

    return (
        <Dialog title={t('auth.changePassword')} {...props} placement="center">
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='flex flex-col gap-4'>
                    <PasswordInput control={control} name="currentPassword" placeholder={t('forms.password.enterCurrentPassword')} label={t('forms.password.currentPassword')} />
                    <div className='w-full h-[1px] bg-[#FFFFFF33]'></div>
                    <PasswordInput
                        placeholder={t('forms.password.enterNewPassword')}
                        label={t('forms.password.newPassword')}
                        control={control}
                        name="newPassword"
                    />
                    <PasswordInput control={control} name="newPasswordConfirmation" placeholder={t('forms.password.enterNewPasswordConfirmation')} label={t('forms.password.confirmPassword')} />
                    <Button
                        type="submit"
                        isDisabled={!formState.isValid}
                        isLoading={isLoading}
                        className='bg-primary py-4 px-4 rounded-12px min-h-[48px] w-full font-gilroy font-semibold text-[14px] leading-[24px] text-black disabled:opacity-50'
                    >
                        {t('auth.changePassword')}
                    </Button>
                </div>
            </form>
        </Dialog>
    )
}

export default ChangePasswordDialog