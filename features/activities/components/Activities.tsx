"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import type { IStoreItem } from "@/types/store-item";
import type { IMission } from "@/types/mission";
import type { IInfoCard } from "@/types/info-card";
import type { IFaqItem } from "@/types/faq-item";
import type { IPromoCardData } from "@/types/promo-card";
import { ActivitiesTabEnum, type ActivitiesTab } from "@/types/activities-tab";
import EmptyStateCard from "@/components/ui/empty-state-card/EmptyStateCard";
import RewardsClubHeader from "./RewardsClubHeader";
import ActivitiesTabs from "./ActivitiesTabs";
import HeroBanner from "./HeroBanner";
import StoreSection from "./StoreSection";
import StoreGrid from "./StoreGrid";
import MissionsSection from "./MissionsSection";
import MissionsGrid from "./MissionsGrid";
import HotPromoSection from "./HotPromoSection";
import InfoSection from "./InfoSection";
import ActivitiesFaq from "./ActivitiesFaq";

const TAB_ROUTES: Record<ActivitiesTab, string> = {
  [ActivitiesTabEnum.Activities]: "/activities",
  [ActivitiesTabEnum.Store]: "/activities/store",
  [ActivitiesTabEnum.Missions]: "/activities/missions",
  [ActivitiesTabEnum.Wheel]: "/activities/wheel",
};

interface Props {
  balance: number;
  storeItems: IStoreItem[];
  missions: IMission[];
  promos: IPromoCardData[];
  infoCards: IInfoCard[];
  faqItems: IFaqItem[];
  defaultTab?: ActivitiesTab;
}

const Activities: FC<Props> = ({
  balance,
  storeItems,
  missions,
  promos,
  infoCards,
  faqItems,
  defaultTab = ActivitiesTabEnum.Activities,
}) => {
  const t = useTranslations("activities");
  const router = useRouter();
  const activeTab = defaultTab;

  const handleTabChange = (tab: ActivitiesTab) => {
    router.push(TAB_ROUTES[tab]);
  };

  return (
    <div className="flex w-full flex-col pb-12 pt-3 md:p-[18px] md:pt-[18px]">
      <div className="flex flex-col gap-3 md:gap-[18px]">
        <RewardsClubHeader balance={balance} />
        <ActivitiesTabs activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      <div className="mt-[26px] flex flex-col gap-[38px] px-3 md:mt-7 md:gap-7 md:px-0">
        {activeTab === ActivitiesTabEnum.Activities && (
          <>
            <HeroBanner />
            <StoreSection items={storeItems} />
            <MissionsSection missions={missions} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === ActivitiesTabEnum.Store && (
          <>
            <HeroBanner />
            <StoreGrid items={storeItems} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === ActivitiesTabEnum.Missions && (
          <>
            <HeroBanner />
            {missions.length > 0 ? (
              <MissionsGrid missions={missions} />
            ) : (
              <EmptyStateCard
                title={t("missions.emptyTitle")}
                description={t("missions.emptyDescription")}
              />
            )}
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}

        {activeTab === ActivitiesTabEnum.Wheel && (
          <>
            <EmptyStateCard
              title={t("wheel.emptyTitle")}
              description={t("wheel.emptyDescription")}
            />
            <HotPromoSection promos={promos} />
            <InfoSection cards={infoCards} />
            <ActivitiesFaq items={faqItems} />
          </>
        )}
      </div>
    </div>
  );
};

export default Activities;
