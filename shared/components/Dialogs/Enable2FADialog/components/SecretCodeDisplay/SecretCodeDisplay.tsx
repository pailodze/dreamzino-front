import React, { FC } from 'react';
import CopyIconProfile from '@/shared/components/Icons/CopyIconProfile';
import { copyString } from '@/shared/helpers/copy-string';
import { useTranslations } from 'next-intl';

interface SecretCodeDisplayProps {
  secretCode?: string;
}

const SecretCodeDisplay: FC<SecretCodeDisplayProps> = ({ secretCode }) => {
  const t = useTranslations();

  const handleCopy = () => {
    if (secretCode) {
      copyString(secretCode);
    }
  };

  return (
    <div className='flex flex-col gap-2'>
      <p className="font-gilroy font-semibold text-[14px] leading-[16px] text-[#FFFFFFB2]">
        {t('security.scanBarcodeOrCopyCode')}
      </p>
      <div className='flex justify-between items-center rounded-[8px] bg-[#0000004D] py-[10px] px-4 min-h-[44px] w-full font-semibold font-gilroy text-[14px] leading-[18px] text-white'>
        <div className='w-[190px] truncate'>{secretCode}</div>
        <div className='cursor-pointer' onClick={handleCopy}>
          <CopyIconProfile />
        </div>
      </div>
    </div>
  );
};

export default SecretCodeDisplay;
