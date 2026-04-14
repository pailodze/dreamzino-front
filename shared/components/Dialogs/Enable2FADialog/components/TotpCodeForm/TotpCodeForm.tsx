import React, { FC } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button } from '@heroui/button';
import Input from '@/shared/components/Input/Input';
import { setTotp } from '@/shared/actions/auth.actions';
import SecretCodeDisplay from '../SecretCodeDisplay/SecretCodeDisplay';
import { ITotp } from '@/shared/types/interfaces/totp.interface';
import QrCodeSection from '../QrCodeSection/QrCodeSection';
import { gtag } from '@/shared/services/analytics.service';
import { amp } from '@/shared/services/analytics-v2.service';
import { useTranslations } from 'next-intl';

interface TotpCodeFormProps {
  onSuccess: () => void;
  totpInfo?: ITotp;
}

interface TwoFactorAuthenticationForm {
  totpCode: string;
}

const TotpCodeForm: FC<TotpCodeFormProps> = ({ onSuccess, totpInfo }) => {
  const t = useTranslations();
  const [isLoading, setIsLoading] = React.useState(false);

  const twoFactorAuthenticationSchema = yup.object({
    totpCode: yup.string().required(t('security.totpCodeRequired')).label('Otp'),
  });

  const { control, handleSubmit, formState: { isValid }, setError } = useForm<TwoFactorAuthenticationForm>({
    resolver: yupResolver(twoFactorAuthenticationSchema)
  });

  const onSubmit = async (data: TwoFactorAuthenticationForm) => {
    setIsLoading(true);
    const res = await setTotp(data.totpCode);

    if (!res.ok) {
      Object.entries(res.errors).forEach(([key, value]) =>
        setError(key as keyof TwoFactorAuthenticationForm, { message: value as string })
      );
    }

    if (res.ok) {
      // Capture 2FA enabled event
      gtag.capture('2fa_enabled');
      amp.capture('2fa_enabled');
      onSuccess();
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className='flex flex-col gap-4'>
        <div className='flex flex-col md:flex-row items-end gap-3'>
          <QrCodeSection authenticatorUrl={totpInfo?.url} />
          <div className='flex flex-col gap-4'>
            <SecretCodeDisplay secretCode={totpInfo?.secretCode} />
            <div className='flex flex-col gap-4'>
              <Input label={t('security.twoFactorCode')} inputWrapperClassName='bg-[#0000004D] data-[hover=true]:!bg-[#0000004D] data-[focus=true]:!bg-[#0000004D]' size='md' name="totpCode" control={control} />
            </div>
          </div>
        </div>
        <Button
          isLoading={isLoading}
          type='submit'
          isDisabled={!isValid}
          className='bg-primary text-black rounded-[12px] min-h-[48px] w-full py-3 px-4 font-gilroy font-semibold text-[14px] leading-[24px]'
        >
          {t('profile.continue')}
        </Button>
      </div>
    </form>
  );
};

export default TotpCodeForm;
