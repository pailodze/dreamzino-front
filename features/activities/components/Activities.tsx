"use client";

import { FC, useState } from "react";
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
import MissionsGrid from "./MissionsGrid";
import WheelEmptyState from "./WheelEmptyState";
import HotPromoSection from "./HotPromoSection";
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
          <>
            <HeroBanner />
            <MissionsGrid missions={missions} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === "wheel" && (
          <>
            <WheelEmptyState />
            <HotPromoSection />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}
      </div>
    </div>
  );
};

export default Activities;
