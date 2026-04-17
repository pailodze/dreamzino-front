"use client";

import { FC, useMemo } from "react";
import { useTranslations } from "next-intl";
import ScrollablePillTabs, { type PillTab } from "@/components/ui/scrollable-pill-tabs/ScrollablePillTabs";
import { ActivitiesTabEnum, type ActivitiesTab } from "@/types/activities-tab";

interface Props {
  activeTab: ActivitiesTab;
  onTabChange: (tab: ActivitiesTab) => void;
}

const TAB_CONFIG: { key: ActivitiesTab; labelKey: string; icon: string; iconW: number; iconH: number }[] = [
  { key: ActivitiesTabEnum.Activities, labelKey: "tabs.activities", icon: "/images/activities/tab-activities-364e4c.png", iconW: 19, iconH: 18 },
  { key: ActivitiesTabEnum.Store, labelKey: "tabs.store", icon: "/images/activities/tab-store-6a4807.png", iconW: 17, iconH: 17 },
  { key: ActivitiesTabEnum.Wheel, labelKey: "tabs.wheel", icon: "/images/activities/tab-wheel-701d64.png", iconW: 14, iconH: 18 },
  { key: ActivitiesTabEnum.Missions, labelKey: "tabs.missions", icon: "/images/activities/tab-missions-699e90.png", iconW: 17, iconH: 18 },
];

const ActivitiesTabs: FC<Props> = ({ activeTab, onTabChange }) => {
  const t = useTranslations("activities");

  const tabs: PillTab<ActivitiesTab>[] = useMemo(
    () =>
      TAB_CONFIG.map((cfg) => ({
        key: cfg.key,
        label: t(cfg.labelKey),
        icon: cfg.icon,
        iconW: cfg.iconW,
        iconH: cfg.iconH,
      })),
    [t],
  );

  return (
    <ScrollablePillTabs
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={onTabChange}
    />
  );
};

export default ActivitiesTabs;
