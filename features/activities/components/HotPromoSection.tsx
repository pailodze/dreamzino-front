"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import ChevronRight from "@/components/ui/icons/ChevronRight";
import { Link } from "@/i18n/navigation";
import HotPromoCard, { type IPromoCardData } from "./HotPromoCard";

const MOCK_PROMOS: IPromoCardData[] = [
  {
    id: "1",
    badge: "Deposit bonus",
    title: "$1500 Casino Reload Bonus",
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",
    objectPosition: { x: 249, y: 22, width: 194, height: 158 },
    buttonLabel: "Get Bonus",
  },
  {
    id: "2",
    badge: "Daily bonus",
    title: "$1500 Friday Bonus",
    bgImage: "/images/activities/mission-bg-1-5d49fe.png",
    objectImage: "/images/activities/mission-obj-1-34e038.png",
    objectPosition: { x: 254, y: 25, width: 186, height: 156 },
    buttonLabel: "Get Bonus",
  },
  {
    id: "3",
    badge: "Deposit bonus",
    title: "UP TO $1500",
    subtitle: "+250 FS",
    bgImage: "/images/activities/mission-bg-3-1b6384.png",
    objectImage: "/images/activities/mission-obj-3-6c9b03.png",
    objectPosition: { x: 249, y: 22, width: 194, height: 158 },
    buttonLabel: "Get Bonus",
  },
];

const HotPromoSection: FC = () => {
  const t = useTranslations("activities");

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="19" height="20" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 0C7 4 3 4 3 8C3 10 4 11 4 11C2.5 10 1 8 1 6C0 9 0 12 2 14C3 15 5 16 7 16C9 16 11 15 12 14C14 12 14 9 13 6C13 8 11.5 10 10 11C10 11 11 10 11 8C11 4 7 4 7 0Z" fill="#FF6B35" />
            <path d="M7 4C7 6 5 6 5 9C5 11 7 12 7 12C7 12 9 11 9 9C9 6 7 6 7 4Z" fill="#FFD23F" />
          </svg>
          <h3 className="font-alexandria text-[18px] font-semibold leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]">
            {t("hotPromo")}
          </h3>
        </div>
        <Link
          href="/promotions"
          className="flex h-[30px] items-center gap-1 rounded-[20px] bg-card-mid px-2.5 font-montserrat text-[10px] font-semibold text-white transition-colors hover:bg-card-light md:h-8 md:px-3 md:text-[12.8px]"
        >
          {t("store.viewAll")}
          <ChevronRight width="16" height="16" />
        </Link>
      </div>

      {/* Cards row */}
      <div className="flex flex-col gap-4 md:flex-row md:gap-[22px]">
        {MOCK_PROMOS.map((promo) => (
          <HotPromoCard key={promo.id} promo={promo} />
        ))}
      </div>
    </div>
  );
};

export default HotPromoSection;
