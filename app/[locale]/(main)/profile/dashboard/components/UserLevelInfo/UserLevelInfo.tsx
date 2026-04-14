'use client'

import { useTranslations } from "next-intl";
import { IVipLevel } from "@/shared/types/interfaces/vip-level.interface";
import { Progress } from "@heroui/progress";
import ProgressBar from "@/app/[locale]/(main)/oldvip/components/UserRank/ProgressBar";

interface Props {
    userLevel: IVipLevel;
}

export const UserLevelInfo = ({ userLevel }: Props) => {
    const t = useTranslations();
    const currentXp = userLevel.currentPoints / 100;
    const nextLevelXp = userLevel.nextLevelPoints / 100;
    const xpLeft = Math.max(0, nextLevelXp - currentXp);

    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-[2px] font-gilroy font-medium text-[16px] leading-[24px]">
                <span className="text-white">{currentXp.toFixed()} XP</span>
                <span className="text-white">/</span>
                <span className="text-[#ffffff99]">{nextLevelXp.toFixed()} XP</span>
            </div>
            <ProgressBar
                progressValue={userLevel.progressPercentageToNextLevel}
            />
            <div className="flex items-center gap-[4px] font-gilroy font-medium text-[14px] leading-[20px] text-[#ffffffb3]">
                <span className="text-white">{xpLeft.toFixed()} XP</span>
                {userLevel.nextLevel && (
                    <>
                        <span className="text-white">{t('profile.until')}</span>
                        <span className="text-[#ffffff99]">{userLevel.nextLevel.name}</span>
                    </>
                )}
            </div>
        </div>
    )
}
