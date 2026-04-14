"use client";

import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {IVipLevel} from "@/shared/types/interfaces/vip-level.interface";
import clsx from "clsx";
import {getActiveBonusesForLevel, RANKS} from "@/shared/constants/vip-bonuses";
import {IData} from "@/shared/api/types/interfaces/data.interface";
import WagerMoreButton
    from "@/app/[locale]/(main)/vip-club/components/VipMe/components/WagerMoreButton/WagerMoreButton";
import Image from "next/image";
import {useTranslations} from "next-intl";

interface VipMeBonus {
    id: string;
    name: string;
    value: string;
    icon: string;
}

interface VipMeProps {
    user: IData<IUser>;
    userLevel: IData<IVipLevel>;
    variant?: "default" | "profile";
}

// Create character mapping from RANKS
const LEVEL_CHARACTERS: Record<string, string> = RANKS.reduce((acc, rank) => {
    acc[rank.name] = rank.imageSrc;
    return acc;
}, {} as Record<string, string>);

const PROFILE_BONUS_ICONS: Record<string, string> = {
    birthday: "/images/profile-vip-table/Rectangle 6938 (1).png",
    wheel: "/images/profile-vip-table/wheel-bonus.png",
    rakeback: "/images/profile-vip-table/Rectangle 6938 (2).png",
    cashback: "/images/profile-vip-table/Rectangle 6938 (3).png",
    reload: "/images/profile-vip-table/Rectangle 6938 (6).png",
    levelup: "/images/profile-vip-table/Rectangle 6938.png"
};

export default function VipMe({user, userLevel, variant = "default"}: VipMeProps) {
    const t = useTranslations('vipClub');

    // Add null checks for data
    if (!userLevel?.data) {
        return null;
    }
    const isProfileVariant = variant === "profile";

    const levelName = userLevel.data.level?.name || "Novice";
    const isNoviceLevel = levelName === "Novice";
    const currentXP = userLevel.data.currentPoints || 0;
    const isGrandLevel = levelName === "Grand";
    const isSupremeLevel = levelName === "Supreme";
    const isEliteLevel = levelName === "Elite";
    const nextCheckpointXP = userLevel.data.nextLevelPoints || 1;
    const nextLevelName = userLevel.data.nextLevel?.name || "Max Level";

    // Get character image based on user's level
    const characterImage = isSupremeLevel
        ? "/images/vip/cards/supreme-legend.png"
        : LEVEL_CHARACTERS[levelName] || LEVEL_CHARACTERS["Novice"];

    // Get active bonuses for the user's current level
    const bonuses = getActiveBonusesForLevel(levelName);
    const activeBonuses: VipMeBonus[] = bonuses.map(bonus => ({
        id: bonus.id,
        name: t(bonus.labelKey),
        value: t('active'),
        icon: bonus.imageSrc
    }));

    const xpRemaining = nextCheckpointXP - currentXP;

    // Use backend-calculated progress percentage
    const progressPercentage = userLevel.data.progressPercentageToNextLevel ?? 0;

    // Check if user is at max level (no next level available)
    const isMaxLevel = !userLevel.data.nextLevel;

    const desktopMinHeight = isNoviceLevel
        ? 313
        : isProfileVariant
            ? 380
            : 320;

    return (
        <div className="relative w-full h-full flex flex-col items-center">
            {/* Desktop Layout */}
            <div
                className={clsx(
                    "hidden md:flex w-full h-full relative overflow-hidden rounded-xl bg-elevation"
                )}
                style={{
                    backdropFilter: 'blur(100px)',
                    minHeight: `${desktopMinHeight}px`
                }}
            >
                <div className="flex gap-3 items-start justify-end w-full">
                    {/* Background image - absolute positioned */}
                    <div className={clsx(
                        "absolute left-0 top-0 h-full pointer-events-none overflow-hidden rounded-xl",
                        isProfileVariant ? "w-[720px]" : "w-[632px]"
                    )}>
                        <Image
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                            src="/images/vip/vipme-bg-desktop.png"
                            fill
                            sizes="632px"
                        />
                    </div>

                    {/* Character image - absolutely positioned to allow overflow */}
                    <div
                        className={clsx(
                            "absolute left-0 flex items-end justify-center pointer-events-none",
                            isSupremeLevel
                                ? "bottom-[55px]"
                                : isEliteLevel
                                    ? "bottom-[53px]"
                                    : isGrandLevel
                                        ? "bottom-[30px]"
                                        : "-bottom-[20px]",
                            isNoviceLevel ? "w-[140px]" : "w-[160px]"
                        )}
                    >
                        <Image
                            alt=""
                            className={clsx(
                                "relative object-contain",
                                isProfileVariant ? "w-[240px] h-[300px]" : "w-[260px] h-[452px]"
                            )}
                            style={{
                                top: isProfileVariant ? '36px' : '20px',
                                transform: `scale(${
                                    (isProfileVariant ? 1.6 : 2) * (isNoviceLevel ? 0.85 : 1)
                                })`
                            }}
                            src={characterImage}
                            width={260}
                            height={452}
                        />
                    </div>

                    {/* Spacer for character */}
                    <div className={clsx(isProfileVariant ? "w-[140px]" : "w-[160px]", "shrink-0")}/>

                    {/* Content section */}
                    <div className="flex-1 flex flex-col gap-2 items-start pl-0 pr-6 py-6 pb-0 min-w-0 relative z-10">
                        <h2 className="font-gilroy font-bold text-[28px] leading-[28px] text-white">
                            {levelName}
                        </h2>

                        <div className="flex flex-col gap-3 items-start w-full">
                            {/* XP Progress Card */}
                            <div
                                className="backdrop-blur bg-[rgba(0,5,20,0.35)] flex flex-col items-start p-4 rounded-xl w-full">
                                <div className="flex flex-col gap-3 items-start w-full">
                                    {/* XP Text or MAX LEVEL */}
                                    {isMaxLevel ? (
                                        <div className="flex items-center h-6">
                                            <p className="font-gilroy font-medium text-base leading-6 text-[#c2c5d6]">
                                                {t('topLevel')}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex gap-0.5 items-center">
                                            <p className="font-gilroy font-medium text-base leading-6 text-white">
                                                {currentXP.toLocaleString()} XP
                                            </p>
                                            <p className="font-gilroy font-medium text-base leading-6 text-white">
                                                /
                                            </p>
                                            <p className="font-gilroy font-medium text-base leading-6 text-[#c2c5d6]">
                                                {nextCheckpointXP.toLocaleString()} XP
                                            </p>
                                        </div>
                                    )}

                                    {/* Progress Bar */}
                                    <div className="bg-[rgba(255,255,255,0.05)] h-2 rounded relative w-full">
                                        <div
                                            className={`absolute border-2 border-[rgba(255,255,255,0.1)] h-2 left-0 rounded-xl top-0 transition-all duration-500 ${
                                                isMaxLevel ? 'bg-[#c600e9]' : 'bg-[#0ecc68]'
                                            }`}
                                            style={{width: isMaxLevel ? '100%' : `${progressPercentage}%`}}
                                        />
                                        {!isMaxLevel && (
                                            <div
                                                className="absolute bg-[#0ecc68] border-[4px] border-[#171426] rounded-full w-4 h-4 top-[-4px] transition-all duration-500"
                                                style={{left: `calc(${progressPercentage}% - 8px)`}}
                                            />
                                        )}
                                    </div>

                                    {/* XP Until Text - hidden for max level */}
                                    {!isMaxLevel && (
                                        <div className='flex items-center justify-between gap-2 w-full'>
                                            <p className="font-gilroy font-medium text-xs leading-4 text-[#c2c5d6]">
                                                <span
                                                    className="font-gilroy font-semibold">{xpRemaining.toLocaleString()}</span> {t('xpUntil', { level: nextLevelName })}
                                            </p>
                                            <WagerMoreButton/>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* {t('activeBonuses')} Section */}
                            <div className="w-full">
                                <p className="font-gilroy font-medium text-base leading-6 text-[rgba(255,255,255,0.7)]">
                                    {t('activeBonuses')}
                                </p>

                                <div
                                    className={clsx(
                                        "max-h-[376px] overflow-y-auto pb-6",
                                        isProfileVariant
                                            ? "grid grid-cols-1 xl:grid-cols-2 gap-2"
                                            : "flex flex-col gap-2"
                                    )}
                                >
                                    {activeBonuses.map((bonus, index) => {
                                        const iconSrc = isProfileVariant
                                            ? PROFILE_BONUS_ICONS[bonus.id] ?? bonus.icon
                                            : bonus.icon;
                                        return (
                                            <div
                                                key={index}
                                                className="backdrop-blur bg-[rgba(0,5,20,0.35)] border border-white/5 rounded-xl px-3 py-3 flex items-center gap-3"
                                            >
                                                <div className="flex items-center gap-3 flex-1 min-w-0">
                                                    <div
                                                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-white/5">
                                                        <Image
                                                            alt=""
                                                            className="w-9 h-9 object-contain"
                                                            src={iconSrc}
                                                            width={36}
                                                            height={36}
                                                        />
                                                    </div>
                                                    <p className="font-gilroy font-medium text-base leading-6 text-white truncate">
                                                        {bonus.name}
                                                    </p>
                                                </div>
                                                <span
                                                    className="font-gilroy font-semibold text-sm leading-6 text-[#0ecc68]">
                        {bonus.value}
                      </span>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className={clsx("md:hidden w-full", !isProfileVariant && "px-4")}>
                <div
                    className="w-full flex flex-col rounded-xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(93.82deg, rgba(255, 255, 255, 0.1) 3.24%, rgba(199, 199, 199, 0.1) 77.35%, rgba(153, 153, 153, 0.1) 122.42%)',
                        backdropFilter: 'blur(100px)'
                    }}
                >
                    <div className="flex flex-col w-full relative">
                        {/* Background image - positioned to cover all edges */}
                        <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                            <Image
                                alt=""
                                className="absolute inset-0 w-full h-full object-cover scale-110"
                                src="/images/vip/vipme-bg-mobile.png"
                                fill
                                sizes="100vw"
                            />
                        </div>

                        {/* Content */}
                        <div className="relative flex flex-col w-full">
                            <div className={clsx(
                                "flex flex-col gap-2 items-start z-10",
                                isProfileVariant ? "px-3 py-5" : "px-4 py-6"
                            )}>
                                <h2 className="font-gilroy font-bold text-xl leading-6 text-white">
                                    {levelName}
                                </h2>

                                <div className="flex flex-col gap-3 items-start w-full">
                                    {/* XP Progress Card */}
                                    <div
                                        className="backdrop-blur bg-[rgba(0,5,20,0.35)] flex flex-col items-start p-4 rounded-xl w-full">
                                        <div className="flex flex-col gap-3 items-start w-full">
                                            {/* XP Text or MAX LEVEL */}
                                            {isMaxLevel ? (
                                                <div className="flex items-center h-6">
                                                    <p className="font-gilroy font-medium text-sm leading-6 text-[#c2c5d6]">
                                                        {t('topLevel')}
                                                    </p>
                                                </div>
                                            ) : (
                                                <div className="flex gap-0.5 items-center">
                                                    <p className="font-gilroy font-medium text-sm leading-6 text-white">
                                                        {currentXP.toLocaleString()} XP
                                                    </p>
                                                    <p className="font-gilroy font-medium text-sm leading-6 text-white">
                                                        /
                                                    </p>
                                                    <p className="font-gilroy font-medium text-sm leading-6 text-[#73768c]">
                                                        {nextCheckpointXP.toLocaleString()} XP
                                                    </p>
                                                </div>
                                            )}

                                            {/* Progress Bar */}
                                            <div className="bg-[rgba(255,255,255,0.05)] h-1.5 rounded relative w-full">
                                                <div
                                                    className={`absolute border-2 border-[rgba(255,255,255,0.1)] h-2 left-0 rounded-xl top-[-0.23px] transition-all duration-500 ${
                                                        isMaxLevel ? 'bg-[#c600e9]' : 'bg-[#0ecc68]'
                                                    }`}
                                                    style={{width: isMaxLevel ? '100%' : `${progressPercentage}%`}}
                                                />
                                                {!isMaxLevel && (
                                                    <div
                                                        className="absolute bg-[#0ecc68] border-4 border-[#171426] rounded-full w-3 h-3 top-[-3px] transition-all duration-500"
                                                        style={{left: `calc(${progressPercentage}% - 6px)`}}
                                                    />
                                                )}
                                            </div>

                                            {/* XP Until Text - hidden for max level */}
                                            {!isMaxLevel && (
                                                <div className='flex items-center justify-between gap-2 w-full'>
                                                    <p className="font-gilroy font-medium text-xs leading-4 text-[rgba(255,255,255,0.7)]">
                                                        {t('xpUntil', { level: nextLevelName })}: <span
                                                        className="font-gilroy font-semibold">{xpRemaining.toLocaleString()}</span>
                                                    </p>
                                                    <WagerMoreButton/>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* {t('activeBonuses')} Section */}
                                    <div className="flex flex-col gap-1 items-start w-full">
                                        <p className="font-gilroy font-medium text-base leading-6 text-[rgba(255,255,255,0.7)]">
                                            {t('activeBonuses')}
                                        </p>

                                        {activeBonuses.map((bonus, index) => {
                                            const iconSrc = isProfileVariant
                                                ? PROFILE_BONUS_ICONS[bonus.id] ?? bonus.icon
                                                : bonus.icon;
                                            return (
                                                <div
                                                    key={index}
                                                    className="backdrop-blur bg-[rgba(0,5,20,0.35)] flex items-center justify-between pl-3 pr-4 py-3 rounded-xl w-full"
                                                >
                                                    <div className="flex gap-3 items-center">
                                                        <Image
                                                            alt=""
                                                            className="w-9 h-9 object-cover"
                                                            src={iconSrc}
                                                            width={36}
                                                            height={36}
                                                        />
                                                        <p className="font-gilroy font-medium text-sm leading-6 text-white">
                                                            {bonus.name}
                                                        </p>
                                                    </div>
                                                    <p className="font-gilroy font-medium text-sm leading-6 text-[#0ecc68]">
                                                        {bonus.value}
                                                    </p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
