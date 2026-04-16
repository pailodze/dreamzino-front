'use client';

import Image from "next/image";
import { FC, useEffect, useState } from "react";
import Button from "@/components/ui/button/Button";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet";
import clsx from "clsx";
import { WagerProgressEnum } from "@/features/promotions/enums/day-promotion-card/wager-progress";
import { formatCurrency } from "@/lib/format-currency";
import { Progress } from "@heroui/progress";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

interface Props {
  dayText?: string;
  depositRangeText?: string;
  wagerText?: string;
  imageSrc?: string;
  isAuthorized?: boolean;
  wagerProgress?: WagerProgressEnum;
  progressValue?: number;
  targetUsd: number;
  wagerMultiplier?: number;
  wageredInUsd: number;
  expiresAt?: string;
  freeSpinCount?: number;
  freeSpinPercentage?: number;
  depositAmountInUsd?: number;
  isCurrentDay?: boolean;
  isWaitingForReset?: boolean;
}


const BASE_FREESPINS = 500;

const DayPromotionCard: FC<Props> = ({
  dayText,
  depositRangeText,
  wagerText = "10x",
  wagerMultiplier = 10,
  imageSrc = "/images/promotions/Wager.webp",
  isAuthorized,
  wagerProgress,
  targetUsd,
  progressValue = 0,
  wageredInUsd,
  expiresAt,
  freeSpinCount = 0,
  freeSpinPercentage = 0,
  depositAmountInUsd = 0,
  isCurrentDay = false,
  isWaitingForReset = false,
}) => {

  const { open } = useDialog();
  const openWallet = useOpenWallet();
  const router = useRouter();
  const t = useTranslations('dayPromotion');
  const tAuth = useTranslations('auth');

  const onCardClick = () => {
    router.push('/starter-pack');
  }

  const displayDayText = dayText || `${t('day')} 1`;
  const displayDepositRangeText = depositRangeText || t('depositRange');
  const [style, setStyle] = useState({});
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    if (!progressValue) return;

    setTimeout(() => {
      setStyle({ left: `calc(${progressValue}% - 0px)` });
    }, 100);
  }, [progressValue]);

  const shouldShowCountdown = wagerProgress === WagerProgressEnum.InProgress ||
    (wagerProgress === WagerProgressEnum.NotStarted && isCurrentDay) ||
    isWaitingForReset;

  useEffect(() => {
    if (!expiresAt || !shouldShowCountdown) return;

    const calculateCountdown = () => {
      const now = new Date().getTime();
      const expiry = new Date(expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setCountdown("00:00:00");
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown(
        `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
      );
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, shouldShowCountdown]);

  const handleButtonClick = () => {
    if (isAuthorized) {
      openWallet({ tab: "deposit" });
      return;
    }

    open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
  };

  // When user deposited (freeSpinCount > 0), show actual missed freespins
  // When user didn't deposit, calculate based on day percentage (100% day1 to 200% day5, +25% each day)
  const missedFreeSpinCount = freeSpinCount > 0
    ? freeSpinCount
    : Math.round(BASE_FREESPINS * freeSpinPercentage / 100);

  return (
    <div onClick={onCardClick} className={clsx("flex lg:flex-1 flex-col items-center justify-between p-6 min-w-[243px] grow flex-shrink-0 h-[467px] rounded-[12px] text-center overflow-hidden cursor-pointer", {
      'bg-greens/[0.08]': wagerProgress === WagerProgressEnum.Completed,
      'bg-[#F85F5D14]': wagerProgress === WagerProgressEnum.Skipped || wagerProgress === WagerProgressEnum.Failed,
      'bg-primary/[0.08] border-1 border-primary': wagerProgress === WagerProgressEnum.InProgress,
      'bg-elevation': wagerProgress === WagerProgressEnum.NotStarted || wagerProgress === WagerProgressEnum.CompletePreviousDay,
    })}>  
      <div className={"flex flex-col gap-4 w-full items-center"}>
        <div className="relative">
          <Image
            src={imageSrc}
            alt=""
            width={157}
            height={164}
            className="object-contain absolute inset-0"
            aria-hidden="true"
          />
          <Image
            src={imageSrc}
            alt={dayText ?? ''}
            width={157}
            height={164}
            className="object-contain  relative"
          />
        </div>
        <div className="flex flex-col items-center justify-center">
          <h2 className="font-gilroy font-bold text-[20px] leading-[28px]">{displayDayText}</h2>
          <div className="flex flex-col items-center gap-1">
            {wagerProgress === WagerProgressEnum.NotStarted || wagerProgress === WagerProgressEnum.CompletePreviousDay ? (
              <>
                <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[20px] text-center">
                  {t('deposit')}:&nbsp;<span className="text-white">{displayDepositRangeText}</span>
                </div>
                <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[20px] text-center">
                  {t('wager')}:&nbsp;<span className="text-white">{wagerText}</span>
                </div>
                <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[25px] text-center">
                  {t('get')}:&nbsp;<span className="text-white">{freeSpinPercentage}% {t('freespins')}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center text-[14px] font-medium font-gilroy leading-[14px] text-[#FFFFFFCC]">
                  {t('deposit')} &nbsp; <span className="text-white">{formatCurrency(depositAmountInUsd)}</span>
                </div>
                <div className="flex items-center text-[14px] font-medium font-gilroy leading-[14px] text-[#FFFFFFCC]">
                  {t('wager')} &nbsp; <span className="text-white">{wagerMultiplier}x</span>
                </div>
                <div className="flex items-center text-[14px] font-medium font-gilroy leading-[14px] text-[#FFFFFFCC]">
                  {t('get')} &nbsp; <span className="text-white">{freeSpinCount} {t('freespins').toLowerCase()}</span>
                </div>
              </>
            )}
          </div>
        </div>
        {wagerProgress !== WagerProgressEnum.NotStarted && wagerProgress !== WagerProgressEnum.Skipped && wagerProgress !== WagerProgressEnum.CompletePreviousDay && (
          <div className="h-[57px] flex flex-col gap-[10.75px] w-full">
            <div className="flex flex-col gap-[7px] font-gilroy font-semibold text-[#FFFFFFCC] text-[12px] leading-[13px]">
              <div className="flex items-center justify-between">
                <span>{formatCurrency(0)}</span>
                {targetUsd && <span>{formatCurrency(targetUsd ?? 0)}</span>}
              </div>
              <div className="relative">
                <Progress value={progressValue} classNames={{
                  track: 'h-[5px] bg-[#D9D9D9]',
                  indicator: clsx({
                    'bg-greens': wagerProgress === WagerProgressEnum.Completed,
                    'bg-[#F85F5D]': wagerProgress === WagerProgressEnum.Failed,
                    'bg-primary': wagerProgress === WagerProgressEnum.InProgress,
                  })
                }} />
                <div
                  style={{ left: 0, ...style }}
                  className="flex-col gap-[7px] bg-transparent transition-[left] duration-500 absolute top-[calc(50%-10px)] flex"
                >
                  <div className={clsx("w-fit flex flex-col gap-[7px]", {
                    '-translate-x-1/2 items-center': progressValue < 90,
                    '-translate-x-full items-end': progressValue >= 90,
                  })}>
                    <div className="rounded-full relative bg-white flex items-center justify-center w-[20px] h-[20px]">
                      <div className={clsx("rounded-full w-[14px] h-[14px]", {
                        'bg-greens': wagerProgress === WagerProgressEnum.Completed,
                        'bg-[#F85F5D]': wagerProgress === WagerProgressEnum.Failed,
                        'bg-primary': wagerProgress === WagerProgressEnum.InProgress,
                      })}></div>
                    </div>
                    <div className={clsx("flex items-center font-gilroy font-semibold text-[12px] leading-[13px]", {
                      'text-greens': wagerProgress === WagerProgressEnum.Completed,
                      'text-[#F85F5D]': wagerProgress === WagerProgressEnum.Failed,
                      'text-[#FFFFFFCC]': wagerProgress === WagerProgressEnum.InProgress,
                    })}>{formatCurrency(wageredInUsd)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {wagerProgress === WagerProgressEnum.NotStarted && (
        <div className="flex flex-col gap-2 md:gap-3 w-full">
          {shouldShowCountdown && countdown && (
            <div className="border-1 flex flex-col min-h-[44px] w-full items-center justify-center py-2 rounded-[10px] bg-[#00000080] border-[#FFFFFF26]">
              <span className="font-gilroy font-medium text-[14px] leading-[20px] text-white">
                <span>{countdown}</span>
                &nbsp;
                <span>{isWaitingForReset ? t('beforeReset') : t('timeLeft')}</span>
              </span>
            </div>
          )}
          {!isWaitingForReset && (
            <div onClick={(e) => e.stopPropagation()}>
              <Button
                variant={ButtonVariantEnum.Primary}
                onClick={handleButtonClick}
                size={ButtonSizeEnum.Large}
                className="w-full min-h-[44px] h-[44px] !rounded-[10px] text-[14px] leading-[20px]"
              >
                {isAuthorized ? t('deposit') : tAuth('signUp')}
              </Button>
            </div>
          )}
        </div>
      )}
      {wagerProgress !== WagerProgressEnum.NotStarted && (
        <div className={clsx("border-1 flex flex-col min-h-[44px] w-full items-center justify-center py-2  border-white/30 rounded-[10px]", {
          'bg-greens/10 border-greens/30': wagerProgress && wagerProgress === WagerProgressEnum.Completed,
          'bg-[#F85F5D1A] border-[#F85F5D4D]': wagerProgress && (wagerProgress === WagerProgressEnum.Skipped || wagerProgress === WagerProgressEnum.Failed),
          'bg-[#00000080] border-[#FFFFFF4D]': wagerProgress && wagerProgress === WagerProgressEnum.InProgress,
        })}>
          <span className={clsx("font-gilroy font-medium text-[14px] leading-[20px]", {
            'bg-[#00000080]': wagerProgress && wagerProgress === WagerProgressEnum.InProgress,
            'text-greens': wagerProgress && wagerProgress === WagerProgressEnum.Completed,
            'text-[#F85F5D]': wagerProgress && (wagerProgress === WagerProgressEnum.Skipped || wagerProgress === WagerProgressEnum.Failed),
            'text-[#FFFFFF]': wagerProgress && wagerProgress === WagerProgressEnum.InProgress,
          })}>
            {wagerProgress === WagerProgressEnum.Completed && t('wonFreespins', { count: freeSpinCount })}
            {wagerProgress === WagerProgressEnum.Skipped && t('missedFreespins', { count: missedFreeSpinCount })}
            {wagerProgress === WagerProgressEnum.Failed && t('missedFreespins', { count: freeSpinCount })}
            {wagerProgress === WagerProgressEnum.InProgress && <>
              <span>
                {countdown}
              </span>
              &nbsp;
              <span>{t('timeLeft')}</span>
            </>}
            {wagerProgress === WagerProgressEnum.CompletePreviousDay && t('completePrevious')}
          </span>
        </div>
      )}
    </div>
  );
};
export default DayPromotionCard;