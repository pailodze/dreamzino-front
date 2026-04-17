"use client";

import { FC, useRef } from "react";
import { useTranslations } from "next-intl";
import type { IPromoCardData } from "@/types/promo-card";
import ActivitiesSectionHeader from "./ActivitiesSectionHeader";
import HotPromoCard from "./HotPromoCard";

const FIRE_ICON = (
  <svg width="19" height="20" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 0C7 4 3 4 3 8C3 10 4 11 4 11C2.5 10 1 8 1 6C0 9 0 12 2 14C3 15 5 16 7 16C9 16 11 15 12 14C14 12 14 9 13 6C13 8 11.5 10 10 11C10 11 11 10 11 8C11 4 7 4 7 0Z" fill="#FF6B35" />
    <path d="M7 4C7 6 5 6 5 9C5 11 7 12 7 12C7 12 9 11 9 9C9 6 7 6 7 4Z" fill="#FFD23F" />
  </svg>
);

interface Props {
  promos: IPromoCardData[];
}

const HotPromoSection: FC<Props> = ({ promos }) => {
  const t = useTranslations("activities");
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px]">
      <ActivitiesSectionHeader
        title={t("hotPromo")}
        icon={FIRE_ICON}
        actionLabel={t("store.viewAll")}
        count={promos.length}
        scrollRef={scrollRef}
      />
      <div
        ref={scrollRef}
        className="flex flex-col gap-4 md:flex-row md:gap-[22px] md:overflow-x-auto md:scrollbar-hide"
      >
        {promos.map((promo) => (
          <HotPromoCard key={promo.id} promo={promo} />
        ))}
      </div>
    </div>
  );
};

export default HotPromoSection;
