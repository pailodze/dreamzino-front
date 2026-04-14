'use client'

import { useTranslations } from 'next-intl';
import { Button } from "@heroui/button";
import { Link } from "@/i18n/navigation";

const StartPlayingNowButton = () => {
    const t = useTranslations('cashback');

    return (
        <Button
            as={Link}
            href="/slots/all"
            className="flex flex-col items-center px-5 py-4 min-h-[48px] rounded-[8px] font-gilroy font-bold text-[16px] leading-[20px] text-[#0A0A0F] uppercase tracking-[1px] w-full md:w-fit transition-all duration-300 shadow-[0px_4px_25px_rgba(251,206,4,0.4)] hover:shadow-[0_8px_35px_rgba(251,206,4,0.5)] hover:-translate-y-[3px]"
            style={{
                background: 'linear-gradient(101.66deg, #FFE55C 0%, #FBCE04 50%, #D4A000 100%)',
            }}
        >
            {t('startPlayingNow')}
        </Button>
    );
};

export default StartPlayingNowButton;