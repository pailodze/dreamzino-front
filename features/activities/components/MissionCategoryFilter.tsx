"use client";

import { FC, useMemo } from "react";
import { useTranslations } from "next-intl";
import ScrollablePillTabs, { type PillTab } from "@/components/ui/scrollable-pill-tabs/ScrollablePillTabs";
import { MissionCategoryEnum, type MissionCategory } from "@/types/mission";

interface Props {
  activeCategory: MissionCategory;
  onCategoryChange: (category: MissionCategory) => void;
}

const CATEGORIES: { key: MissionCategory; labelKey: string }[] = [
  { key: MissionCategoryEnum.Overview, labelKey: "filters.overview" },
  { key: MissionCategoryEnum.Available, labelKey: "filters.available" },
  { key: MissionCategoryEnum.Locked, labelKey: "filters.locked" },
  { key: MissionCategoryEnum.Completed, labelKey: "filters.completed" },
];

const MissionCategoryFilter: FC<Props> = ({ activeCategory, onCategoryChange }) => {
  const t = useTranslations("activities.missions");

  const tabs: PillTab<MissionCategory>[] = useMemo(
    () => CATEGORIES.map((cat) => ({ key: cat.key, label: t(cat.labelKey) })),
    [t],
  );

  return (
    <ScrollablePillTabs
      tabs={tabs}
      activeTab={activeCategory}
      onTabChange={onCategoryChange}
    />
  );
};

export default MissionCategoryFilter;
