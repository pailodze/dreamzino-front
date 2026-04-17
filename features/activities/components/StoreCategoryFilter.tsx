"use client";

import { FC, useMemo } from "react";
import { useTranslations } from "next-intl";
import ScrollablePillTabs, { type PillTab } from "@/components/ui/scrollable-pill-tabs/ScrollablePillTabs";
import { StoreCategoryEnum, type StoreCategory } from "@/types/store-category";

interface Props {
  activeCategory: StoreCategory;
  onCategoryChange: (category: StoreCategory) => void;
}

const CATEGORIES: { key: StoreCategory; labelKey: string }[] = [
  { key: StoreCategoryEnum.All, labelKey: "filters.all" },
  { key: StoreCategoryEnum.Cashspins, labelKey: "filters.cashspins" },
  { key: StoreCategoryEnum.Freespins, labelKey: "filters.freespins" },
  { key: StoreCategoryEnum.Money, labelKey: "filters.money" },
];

const StoreCategoryFilter: FC<Props> = ({ activeCategory, onCategoryChange }) => {
  const t = useTranslations("activities.store");

  const tabs: PillTab<StoreCategory>[] = useMemo(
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

export default StoreCategoryFilter;
