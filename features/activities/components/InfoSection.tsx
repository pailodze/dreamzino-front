"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import type { IInfoCard } from "@/types/info-card";
import InfoCard from "./InfoCard";

interface Props {
  cards: IInfoCard[];
}

const InfoSection: FC<Props> = ({ cards }) => {
  const t = useTranslations("activities.info");

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px] md:py-12">
      <h3 className="font-alexandria font-semibold text-[18px] leading-[1.5em] text-white md:text-[22px] md:leading-[1.36em]">
        {t("title")}
      </h3>
      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 md:gap-[18px]">
        {cards.map((card) => (
          <InfoCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
};

export default InfoSection;
