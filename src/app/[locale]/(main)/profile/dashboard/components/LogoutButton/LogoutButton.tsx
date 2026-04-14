'use client'
import React, { useState } from 'react'
import { Button } from '@heroui/button'
import { useTranslations } from 'next-intl';
import { logOut } from '@/shared/actions/auth.actions';
import ProfileLogoutIconSecond from '@/shared/components/Icons/ProfileLogoutIconSecond';
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

const LogoutButton = () => {
    const t = useTranslations();
    const [isLoading, setIsLoading] = useState(false);

    const onClick = async () => {
        setIsLoading(true);
        gtag.capture('logout', { method: 'manual' });
        amp.capture('logout', { method: 'manual' });
        gtag.reset();
        amp.reset();
        await logOut();
        setIsLoading(false);
    }

  return (
    <Button onPress={onClick} isLoading={isLoading} className="w-full bg-primary/10 px-3 py-2 gap-2 font-gilroy font-semibold text-[14px] text-primary rounded-[8px] leading-[20px]" disabled={isLoading}>
      <span>{t('profile.logOut')}</span>
      <ProfileLogoutIconSecond />
      </Button>
  )
}

export default LogoutButton