'use client'
import BetHistoryIcon from '@/shared/components/Icons/BetHistoryIcon';
import SecurityIcon from '@/shared/components/Icons/SecurityIcon';
import DashboardIcon from '@/shared/components/Icons/DashboardIcon';
import ProfileTransactionIcon from '@/shared/components/Icons/ProfileTransactionIcon';
import RolloverIcon from '@/shared/components/Icons/RolloverIcon';
import { Tab, Tabs } from '@heroui/tabs';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import React, { cloneElement, useMemo } from 'react'

const ProfileMenuMobile = () => {
    const pathname = usePathname();
    const router = useRouter();
    const t = useTranslations();

    const tabs = useMemo(
        () => [
            { href: '/profile/dashboard', title: t('profile.dashboard'), icon: <DashboardIcon /> },
            { href: '/profile/transactions', title: t('profile.transaction'), icon: <ProfileTransactionIcon /> },
            { href: "/profile/bet-history", title: t('profile.betHistory'), icon: <BetHistoryIcon /> },
            { href: '/profile/rollovers', title: t('profile.rollovers'), icon: <RolloverIcon /> },
            { href: '/profile/security', title: t('profile.security'), icon: <SecurityIcon /> },
        ],
        [t],
    );

    const selectedKey = useMemo(() => {
        const active = tabs.find((tab) => pathname.endsWith(tab.href ?? ''));
        return active?.href ?? "/profile/dashboard";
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