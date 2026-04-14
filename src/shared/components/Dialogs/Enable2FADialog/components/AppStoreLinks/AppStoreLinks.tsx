import React, { FC } from 'react';
import AppleIcon from '@/shared/components/Icons/AppleIcon';
import PlayStoreIcon from '@/shared/components/Icons/PlayStoreIcon';
import StoreLink from './components/StoreLink/StoreLink';
import { useTranslations } from 'next-intl';

const AppStoreLinks: FC = () => {
  const t = useTranslations();

  return (
    <div className='flex flex-col gap-2 rounded-[8px] w-full'>
      <h3 className="font-gilroy font-medium text-[14px] leading-[20px] text-white">
        {t('security.downloadAuthenticatorApp')}
      </h3>
      <div className='flex gap-2 items-center w-full'>
        <StoreLink
          icon={<AppleIcon />}
          label={t('security.downloadFrom')}
          storeName={t('security.appStore')}
          href="https://apps.apple.com/app/google-authenticator/id388497605"
        />
        <StoreLink
          icon={<PlayStoreIcon />}
          label={t('security.downloadFrom')}
          storeName={t('security.playStore')}
          href="https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2"
        />
      </div>
    </div>
  );
};

export default AppStoreLinks;
