"use client";

import { FC, useMemo } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import ProfileTransactionIcon from "@/components/ui/icons/ProfileTransactionIcon";
import ProfileMenuItem from "./ProfileMenuItem";
import BetHistoryIcon from "@/components/ui/icons/BetHistoryIcon";
import SecurityIcon from "@/components/ui/icons/SecurityIcon";
import DashboardIcon from "@/components/ui/icons/DashboardIcon";
import { logOut } from "@/features/auth/actions";
import ProfileLogoutIcon from "@/components/ui/icons/ProfileLogoutIcon";
import RolloverIcon from "@/components/ui/icons/RolloverIcon";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";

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
