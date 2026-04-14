'use client';

import { Button } from "@heroui/button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const VipClubButton = () => {
    const t = useTranslations();
    return (
        <Button as={Link} href="/vip-club" className="md:py-3 py-[6px] px-4 rounded-[12px] min-w-0 min-h-0 h-[36px] md:h-[48px] bg-primary/10 text-primary font-gilroy font-semibold text-[14px] leading-[24px] md:text-[16px] md:leading-[24px]">
            <span className="hidden md:inline">{t('profile.learnMoreVip')}</span>
            <span className="md:hidden">{t('profile.learnMore')}</span>
        </Button>
    );
};

export default VipClubButton;
