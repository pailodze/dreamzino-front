"use client";

import { FC, useMemo } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import ProfileTransactionIcon from "@/shared/components/Icons/ProfileTransactionIcon";
import ProfileMenuItem from "./ProfileMenuItem";
import BetHistoryIcon from "@/shared/components/Icons/BetHistoryIcon";
import SecurityIcon from "@/shared/components/Icons/SecurityIcon";
import DashboardIcon from "@/shared/components/Icons/DashboardIcon";
import { logOut } from "@/shared/actions/auth.actions";
import ProfileLogoutIcon from "@/shared/components/Icons/ProfileLogoutIcon";
import RolloverIcon from "@/shared/components/Icons/RolloverIcon";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

const ProfileMenu: FC = () => {
    const pathname = usePathname();
    const router = useRouter();
    const t = useTranslations();

    const tabs = useMemo(
        () => [
            { href: '/profile/dashboard', title: t('profile.dashboard'), icon: <DashboardIcon /> },
            { href: '/profile/transactions', title: t('profile.transaction'), icon: <ProfileTransactionIcon /> },
            { href: "/profile/bet-history" , title: t('profile.betHistory'), icon: <BetHistoryIcon /> },
            { href: '/profile/rollovers', title: t('profile.rollovers'), icon: <RolloverIcon /> },
            { href: '/profile/security', title: t('profile.security'), icon: <SecurityIcon /> },
            { title: t('profile.logout'), onClick: async () => { gtag.reset(); amp.reset(); await logOut(); }, icon: <ProfileLogoutIcon /> }
        ],
        [t],
    );

    const selectedKey = useMemo(() => {
        const active = tabs.find((tab) => pathname.endsWith(tab.href ?? ''));
        return active?.href ?? "/profile/dashboard";
    }, [pathname, tabs]);

    return (
        <>
            <div className="flex-col gap-2 hidden md:flex">
                {tabs.map((tab) => <ProfileMenuItem href={tab.href} onClick={tab?.onClick} isActive={selectedKey === tab.href} key={tab.href ?? tab.title} icon={tab.icon}>{tab.title}</ProfileMenuItem>)}
            </div>
        </>
    );
};

export default ProfileMenu;
