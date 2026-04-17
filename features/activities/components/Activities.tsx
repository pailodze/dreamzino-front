"use client";

import { FC, useState } from "react";
import { useTranslations } from "next-intl";
import type { IStoreItem } from "@/types/store-item";
import type { IMission } from "@/types/mission";
import type { IInfoCard } from "@/types/info-card";
import type { IFaqItem } from "@/types/faq-item";
import type { ActivitiesTab } from "@/types/activities-tab";
import RewardsClubHeader from "./RewardsClubHeader";
import ActivitiesTabs from "./ActivitiesTabs";
import HeroBanner from "./HeroBanner";
import StoreSection from "./StoreSection";
import StoreGrid from "./StoreGrid";
import MissionsSection from "./MissionsSection";
import InfoSection from "./InfoSection";
import ActivitiesFaq from "./ActivitiesFaq";

interface Props {
  balance: number;
  storeItems: IStoreItem[];
  missions: IMission[];
  infoCards: IInfoCard[];
  faqItems: IFaqItem[];
}

const Activities: FC<Props> = ({
  balance,
  storeItems,
  missions,
  infoCards,
  faqItems,
}) => {
  const t = useTranslations("activities.wheel");
  const [activeTab, setActiveTab] = useState<ActivitiesTab>("activities");

  return (
    <div className="flex w-full flex-col gap-[26px] pb-12 pt-3 md:gap-9 md:p-[18px] md:pt-[18px]">
      {/* Top: header + tabs */}
      <div className="flex flex-col gap-3 md:gap-[18px]">
        <RewardsClubHeader balance={balance} />
        <ActivitiesTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Content sections */}
      <div className="flex flex-col gap-[38px] px-3 md:gap-9 md:px-0">
        {activeTab === "activities" && (
          <>
            <HeroBanner />
            <StoreSection items={storeItems} />
            <MissionsSection missions={missions} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === "store" && (
          <>
            <HeroBanner />
            <StoreGrid items={storeItems} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === "missions" && (
          <MissionsSection missions={missions} />
        )}

        {activeTab === "wheel" && (
          <div className="flex min-h-[200px] items-center justify-center rounded-[22px] bg-card">
            <span className="font-alexandria text-[18px] font-semibold text-text-secondary">
              {t("comingSoon")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Activities;
