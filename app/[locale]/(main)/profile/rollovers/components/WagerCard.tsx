"use client";

import { FC, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter, Link } from "@/i18n/navigation";
import { IWager } from "@/shared/types/interfaces/wager.interface";
import { IUserWager } from "@/shared/types/interfaces/user-wager.interface";
import { WagerStatusEnum } from "@/shared/types/enums/wager-status.enum";
import { WagerTypeEnum } from "@/shared/types/enums/wager-type.enum";
import { userService } from "@/shared/services/user.service";
import { mutate } from "swr";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { formatCurrency } from "@/shared/helpers/format-currency";
import Image from "next/image";

const CRYPTO_BRAND_COLORS: Record<string, string> = {
  "USDT": "#26A17B",
  "Bitcoin": "#F7931A",
  "Ethereum": "#627EEA",
  "USDC": "#2775CA",
  "TRX": "#EF0027",
  "Litecoin": "#345D9D",
  "Dogecoin": "#C2A633",
  "Ripple": "#23292F",
  "Bitcoin Cash": "#8DC351",
  "POL": "#8247E5",
  "Solana": "#9945FF",
  "BNB": "#F3BA2F",
};

interface WagerCardProps {
  wager: IWager;
}

const WagerCard: FC<WagerCardProps> = ({ wager }) => {
  const t = useTranslations();
  const router = useRouter();
  const [isForfeiting, setIsForfeiting] = useState(false);
  const [cancelRequested, setCancelRequested] = useState(false);
  const [detail, setDetail] = useState<IUserWager | null>(null);
  const [loaded, setLoaded] = useState(false);

  const isActive = wager.status === WagerStatusEnum.Active;
  const isCancellable = isActive && !cancelRequested && (wager.type === WagerTypeEnum.Bonus || wager.type === WagerTypeEnum.Freespin);
  const isCanceled = wager.status === WagerStatusEnum.Forfeited || wager.status === WagerStatusEnum.Canceled;
  const isExpired = wager.status === WagerStatusEnum.Expired;
  const isCompleted = wager.status === WagerStatusEnum.Success;
  const isInactive = !isActive;

  const cryptoName = wager.cryptoCurrencyName ?? wager.transaction?.cryptoCurrency?.name;
  const iconSrc = cryptoName ? `/icons/crypto/${toKebabCase(cryptoName)}.svg` : null;
  const brandColor = cryptoName ? CRYPTO_BRAND_COLORS[cryptoName] ?? "#FFFFFF" : "#FFFFFF";

  useEffect(() => {
    let cancelled = false;
    userService.getUserWagerById(wager.id).then((res) => {
      if (!cancelled && res.data) {
        setDetail(res.data);
      }
    }).catch(() => {}).finally(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => { cancelled = true; };
  }, [wager.id, wager.status]);

  const progress = detail?.progress;
  const wagered = progress?.wageredInUsd ?? 0;
  const target = progress?.targetWagerInUsd ?? 0;
  const left = progress?.wageringLeftInUsd ?? 0;
  const percentage = progress?.wagerPercentage ?? 0;

  const handleRequestCancel = async () => {
    if (isForfeiting || cancelRequested) return;
    setIsForfeiting(true);
    try {
      await userService.requestCancelWager(wager.id);
      setCancelRequested(true);
    } catch {
      // silent
    }
    setIsForfeiting(false);
  };

  const statusBadge = () => {
    if (isCanceled) return <span className="bg-[#e8364b] text-white text-[12px] leading-[16px] font-gilroy font-semibold px-2 py-1.5 rounded-md leading-4">{t("common.canceled")}</span>;
    if (isExpired) return <span className="bg-[#e8364b] text-white text-[12px] leading-[16px] font-gilroy font-semibold px-2 py-1.5 rounded-md leading-4">{t("common.expired")}</span>;
    if (isCompleted) return <span className="bg-greens/10 text-greens text-[12px] leading-[16px] font-gilroy font-semibold px-2 py-1.5 rounded-md leading-4">{t("common.completed")}</span>;
    return null;
  };

  const title = wager.title
    ? wager.title
    : wager.type === WagerTypeEnum.Bonus
      ? t("rollovers.bonusWager")
      : t("rollovers.depositWager");
  const hasGameImage = !!wager.gameImageUrl;

  const depositAmount = wager.lockedAmountInUsd
    ? formatCurrency(wager.lockedAmountInUsd)
    : "";

  return (
    <div className="bg-elevation-dark rounded-xl p-3 flex flex-col gap-3 items-end justify-center w-full min-h-[187px]">
      {/* Header */}
      <div className="flex gap-2 items-center w-full">
        {/* Icon */}
        {hasGameImage ? (
          <div className="rounded-[8px] w-[52px] h-[56] shrink-0 overflow-hidden">
            <Image src={wager.gameImageUrl!} alt={title} width={52} height={52} className="w-full h-full object-cover rounded-[8px]" />
          </div>
        ) : (
          <div className="rounded-[8px] w-[52px] h-[56] flex items-center justify-center shrink-0" style={{ backgroundColor: `${brandColor}15` }}>
            {iconSrc ? (
              <Image src={iconSrc} alt={cryptoName ?? ""} width={28} height={28} />
            ) : (
              <div className="size-7 bg-white/10 rounded" />
            )}
          </div>
        )}

        {/* Info */}
        <div className="flex flex-1 gap-1 items-start min-w-0">
          <div className="flex flex-col gap-[3px] flex-1 min-w-0">
            <p className="font-gilroy font-semibold text-[14px] leading-[18px] text-white">{title}</p>
            {wager.mergedBonuses && wager.mergedBonuses.length > 1 ? (
              <>
                <div className="flex gap-1 text-[12px] leading-[16px] font-gilroy font-medium">
                  <span className="text-white/60">{t("rollovers.wager")}:</span>
                  <span className="text-white">{wager.mergedBonuses.filter(b => b.wagerMultiplier).map(b => `${b.wagerMultiplier}x`).join(' + ') || `${wager.wagerMultiplier}x`}</span>
                </div>
                <div className="flex gap-1 text-[12px] leading-[16px] font-gilroy font-medium">
                  <span className="text-white/60">{t("rollovers.amount")}:</span>
                  <span className="text-white">{wager.mergedBonuses.map(b => formatCurrency(b.amountInUsd)).join(' + ')}</span>
                </div>
                <div className="flex gap-1 text-[12px] leading-[16px] font-gilroy font-medium">
                  <span className="text-white/60">{t("rollovers.wagerRequirement")}:</span>
                  <span className="text-white">{formatCurrency(wager.totalWagerRequirementInUsd ?? 0)}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex gap-1 text-[12px] leading-[16px] font-gilroy font-medium">
                  <span className="text-white/60">{t("rollovers.wager")}:</span>
                  <span className="text-white">{wager.wagerMultiplier}x</span>
                </div>
                {depositAmount && (
                  <div className="flex gap-1 text-[12px] leading-[16px] font-gilroy font-medium">
                    <span className="text-white/60">{t("rollovers.amount")}:</span>
                    <span className="text-white">{depositAmount}</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Action / Status badge */}
          <div className="shrink-0 flex items-center">
            {cancelRequested ? (
              <span className="bg-warning/15 text-warning text-[12px] leading-[16px] font-gilroy font-semibold px-2 py-1.5 rounded-md">{t("rollovers.cancelRequested")}</span>
            ) : isCancellable ? (
              <button
                onClick={handleRequestCancel}
                disabled={isForfeiting}
                className="bg-[#e8364b] text-white text-[12px] leading-[16px] font-gilroy font-semibold px-2 h-8 rounded-md leading-4 hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                {isForfeiting ? "..." : t("common.cancel")}
              </button>
            ) : (
              statusBadge()
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-center justify-between text-[12px] leading-[16px]">
          <div className="flex gap-[2px] items-center">
            <span className="font-gilroy font-medium text-white/60">{t("rollovers.progress")}:</span>
            <span className="font-gilroy font-semibold text-white">{formatCurrency(wagered)}</span>
          </div>
          <div className="flex gap-[2px] items-center">
            <span className="font-gilroy font-medium text-white/60">{t("rollovers.goal")}</span>
            <span className="font-gilroy font-semibold text-primary">{formatCurrency(target)}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-white/10 rounded-xl h-2 w-full">
          <div
            className={`h-2 rounded-xl transition-all ${
              isCompleted ? "bg-greens" : (isCanceled || isExpired) ? "bg-white/10" : "bg-primary"
            }`}
            style={{ width: isCompleted ? "100%" : `${Math.min(100, percentage)}%` }}
          />
        </div>

        {/* Wager left text */}
        <p className="text-[12px] leading-[16px] font-gilroy font-medium text-white/60">
          {isCompleted ? (
            <span className="text-greens">{t("rollovers.completed")}</span>
          ) : (
            <>
              {t("rollovers.wager")}{" "}
              <span className="text-primary">{formatCurrency(left > 0 ? left : 0)}</span>{" "}
              {t("rollovers.toUnlock")}
            </>
          )}
        </p>
      </div>

      {/* Wager More / Completed button */}
      <div className="w-full">
        {isCompleted ? (
          <div className="w-full flex items-center justify-center rounded-md p-2 font-gilroy font-semibold text-[12px] leading-[16px] bg-greens/10 text-greens">
            {t("common.completed")}
          </div>
        ) : (isCanceled || isExpired) ? (
          <div className="w-full flex items-center justify-center rounded-md p-2 font-gilroy font-semibold text-[12px] leading-[16px] bg-[#e8364b] text-white">
            {t("rollovers.wagerMore")}
          </div>
        ) : (
          <Link
            href="/slots"
            className="w-full flex items-center justify-center rounded-md p-2 font-gilroy font-semibold text-[12px] leading-[16px] bg-primary text-black"
          >
            {t("rollovers.wagerMore")}
          </Link>
        )}
      </div>
    </div>
  );
};

export default WagerCard;
