import React, { FC } from 'react';
import QrCode from '@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/QrCode/QrCode';

interface QrCodeSectionProps {
  authenticatorUrl?: string;
}

const QrCodeSection: FC<QrCodeSectionProps> = ({ authenticatorUrl }) => {
  return (
    <div className='flex flex-col items-center w-full max-w-[220px] md:w-fit md:max-w-none mx-auto'>
      <QrCode authenticatorUrl={authenticatorUrl} />
    </div>
  );
};

export default QrCodeSection;
