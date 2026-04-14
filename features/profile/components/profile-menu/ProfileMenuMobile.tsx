'use client'
import BetHistoryIcon from '@/components/ui/icons/BetHistoryIcon';
import SecurityIcon from '@/components/ui/icons/SecurityIcon';
import DashboardIcon from '@/components/ui/icons/DashboardIcon';
import ProfileTransactionIcon from '@/components/ui/icons/ProfileTransactionIcon';
import RolloverIcon from '@/components/ui/icons/RolloverIcon';
import { Tab, Tabs } from '@heroui/tabs';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import React, { cloneElement, useMemo } from 'react'
import { PROFILE_ROUTES } from '@/config';

const ProfileMenuMobile = () => {
    const pathname = usePathname();
    const router = useRouter();
    const t = useTranslations();

    const tabs = useMemo(
        () => [
            { href: PROFILE_ROUTES.Dashboard, title: t('profile.dashboard'), icon: <DashboardIcon /> },
            { href: PROFILE_ROUTES.Transactions, title: t('profile.transaction'), icon: <ProfileTransactionIcon /> },
            { href: PROFILE_ROUTES.BetHistory, title: t('profile.betHistory'), icon: <BetHistoryIcon /> },
            { href: PROFILE_ROUTES.Rollovers, title: t('profile.rollovers'), icon: <RolloverIcon /> },
            { href: PROFILE_ROUTES.Security, title: t('profile.security'), icon: <SecurityIcon /> },
        ],
        [t],
    );

    const selectedKey = useMemo(() => {
        const active = tabs.find((tab) => pathname.endsWith(tab.href ?? ''));
        return active?.href ?? PROFILE_ROUTES.Dashboard;
    }, [pathname, tabs]);

    return (
        <div className="flex md:hidden max-w-full overflow-x-auto scrollbar-hide">
            <Tabs
                aria-label="Profile navigation"
                selectedKey={selectedKey}
                onSelectionChange={(key) => router.push(key as string)}
                variant="underlined"
                classNames={{
                    tabList: "w-full relative rounded-none overflow-y-hidden p-0 border-b border-divider h-[44px]",
                    cursor: "w-full bg-primary",
                    tab: "max-w-fit px-4 py-2.5 h-[44px]",
                    tabContent: "group-data-[selected=true]:text-primary font-gilroy font-bold text-[14px] leading-[18px]",
                }}
            >
                {tabs.map((tab) => {
                    const isActive = selectedKey === tab.href;

                    return <Tab
                        key={tab.href}
                        title={
                            <div className="flex items-center gap-2">
                                {cloneElement(tab.icon, { color: isActive ? "#FBCE04" : '#9B99A1' })}
                                <span>{tab.title}</span>
                            </div>
                        }
                    />
                })}
            </Tabs>
        </div>
    )
}

export default ProfileMenuMobile