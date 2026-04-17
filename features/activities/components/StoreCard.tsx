"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import type { IStoreItem } from "@/types/store-item";
import CrownIcon from "@/components/ui/icons/CrownIcon";

interface Props {
  item: IStoreItem;
}

const TYPE_LABEL_KEY: Record<IStoreItem["type"], string> = {
  freespins: "freespins",
  bonus: "bonus",
  cashspins: "cashSpins",
  cash: "cash",
};

const StoreCard: FC<Props> = ({ item }) => {
  const t = useTranslations("activities.store");
  const hasImage = item.type === "freespins" || item.type === "cashspins";

  return (
    <>
      {/* Desktop: vertical card */}
      <div className="hidden h-full flex-1 flex-col gap-3 rounded-[22px] bg-card p-4 md:flex">
        {/* Image area */}
        <div
          className="relative flex h-[152px] items-start overflow-hidden rounded-xl"
          style={{ backgroundColor: item.imageBgColor }}
        >
          {hasImage && (
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 blur-sm"
              style={{
                backgroundImage: item.imageUrl
                  ? `url(${item.imageUrl})`
                  : undefined,
              }}
            />
          )}
          {!hasImage && (
            <div className="absolute right-0 top-0 flex h-full w-1/2 items-center justify-center opacity-20">
              <CrownIcon size={120} />
            </div>
          )}
          {hasImage && item.imageUrl && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="h-[120px] w-[120px] rounded-lg bg-contain bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${item.imageUrl})` }}
              />
            </div>
          )}
          <div className="relative z-10 flex w-full items-start justify-between p-2 pt-3">
            <span className="rounded-xl border border-secondary-stroke bg-card-light px-2 py-1 font-montserrat text-[10px] font-semibold leading-[1.6em] text-white">
              {t(TYPE_LABEL_KEY[item.type])}
            </span>
            {item.provider && (
              <span
                className="rounded-lg px-2 py-1 font-montserrat text-[10px] font-semibold leading-[1.6em] text-white"
                style={{
                  backgroundColor: "rgba(198, 208, 255, 0.3)",
                  backdropFilter: "blur(4px)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                }}
              >
                {item.provider}
              </span>
            )}
          </div>
        </div>

        {/* Info area */}
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <h4 className="font-alexandria font-semibold text-[18px] leading-[1.5em] text-white">
              {item.title}
            </h4>
            {item.subtitle && (
              <p className="font-montserrat font-semibold text-[14px] leading-[1.5em] text-text-primary">
                {item.subtitle}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <div className="flex flex-1 flex-col items-center gap-0.5 rounded-lg bg-card-mid p-1.5">
              <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-secondary">
                {t("cost")}
              </span>
              <div className="flex items-center gap-1">
                <CrownIcon size={14} />
                <span className="font-montserrat text-[14px] font-semibold leading-[1.5em] text-white">
                  {item.cost}
                </span>
              </div>
            </div>
            {item.bet && (
              <div className="flex flex-1 flex-col items-center gap-0.5 rounded-lg bg-card-mid p-1.5">
                <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-secondary">
                  {t("bet")}
                </span>
                <span className="font-montserrat text-[14px] font-semibold leading-[1.5em] text-white">
                  {item.bet}
                </span>
              </div>
            )}
            <div className="flex flex-1 flex-col items-center gap-0.5 rounded-lg bg-card-mid p-1.5">
              <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-secondary">
                {t("wager")}
              </span>
              <span className="font-montserrat text-[14px] font-semibold leading-[1.5em] text-white">
                {item.wager}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="w-full rounded-full bg-primary py-2 font-montserrat text-[12.8px] font-semibold text-white"
            style={{
              boxShadow:
                "0px 0px 27.4px rgba(39, 65, 192, 1), 0px 4px 4px rgba(0, 0, 0, 0.25)",
              textShadow: "0px 1px 4px rgba(0, 0, 0, 0.25)",
            }}
          >
            {t("buy")}
          </button>
        </div>
      </div>

      {/* Mobile: horizontal row card */}
      <div className="flex items-center gap-3 rounded-2xl bg-card p-3 md:hidden">
        {/* Left: info */}
        <div className="flex flex-1 flex-col gap-2">
          {/* Badge */}
          <span className="inline-flex h-[22px] self-start items-center rounded-xl border border-secondary-stroke bg-card-light px-2 py-1 font-montserrat text-[10px] font-semibold leading-[1.6em] text-white">
            {t(TYPE_LABEL_KEY[item.type])}
          </span>

          {/* Title + Price + Stats + Buy */}
          <div className="flex flex-col gap-3">
            {/* Title + Price group */}
            <div className="flex flex-col gap-0.5">
              <h4 className="font-alexandria font-semibold text-[16px] leading-[1.5em] text-white">
                {item.title}
              </h4>
              <div className="flex items-center gap-1.5">
                <CrownIcon size={14} />
                <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
                  {item.cost}
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex gap-1.5">
              {item.spins != null && (
                <div className="flex flex-1 flex-col rounded-lg bg-card-mid px-1.5 py-1">
                  <span className="font-montserrat text-[10px] font-semibold leading-[1.6em] text-secondary">
                    {t("spins")}
                  </span>
                  <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
                    {item.spins}
                  </span>
                </div>
              )}
              {item.bet && (
                <div className="flex flex-1 flex-col rounded-lg bg-card-mid px-1.5 py-1">
                  <span className="font-montserrat text-[10px] font-semibold leading-[1.6em] text-secondary">
                    {t("bet")}
                  </span>
                  <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
                    {item.bet}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col rounded-lg bg-card-mid px-1.5 py-1">
                <span className="font-montserrat text-[10px] font-semibold leading-[1.6em] text-secondary">
                  {t("wager")}
                </span>
                <span className="font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
                  {item.wager}
                </span>
              </div>
            </div>

            {/* Buy button */}
            <button
              type="button"
              className="w-full rounded-full bg-primary p-2 font-montserrat text-[12.8px] font-semibold text-white"
              style={{
                boxShadow:
                  "0px 0px 27.4px rgba(39, 65, 192, 1), 0px 4px 4px rgba(0, 0, 0, 0.25)",
                textShadow: "0px 1px 4px rgba(0, 0, 0, 0.25)",
              }}
            >
              {t("buy")}
            </button>
          </div>
        </div>

        {/* Right: image area */}
        <div className="flex w-[125px] flex-shrink-0 flex-col items-stretch gap-1.5">
          <div
            className="relative h-[145px] w-[125px] overflow-hidden rounded-2xl"
            style={{ backgroundColor: item.imageBgColor }}
          >
            {/* Blurred background image */}
            {hasImage && item.imageUrl && (
              <div
                className="absolute inset-[-2px] bg-cover bg-center blur-sm"
                style={{ backgroundImage: `url(${item.imageUrl})` }}
              />
            )}
            {/* Center game logo */}
            {hasImage && item.imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center pt-[25px]">
                <div
                  className="h-[77px] w-[87px] bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${item.imageUrl})` }}
                />
              </div>
            )}
            {!hasImage && (
              <div className="absolute inset-0 flex items-center justify-center">
                <CrownIcon size={80} className="opacity-20" />
              </div>
            )}
          </div>
          {item.provider && (
            <span className="text-center font-montserrat text-[10px] font-semibold leading-[1.6em] text-secondary">
              {item.provider}
            </span>
          )}
        </div>
      </div>
    </>
  );
};

export default StoreCard;
