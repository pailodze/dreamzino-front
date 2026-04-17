"use client";

import { FC, useMemo, useState } from "react";
import type { IStoreItem } from "@/types/store-item";
import { StoreCategoryEnum, type StoreCategory } from "@/types/store-category";
import StoreCategoryFilter from "./StoreCategoryFilter";
import StoreCard from "./StoreCard";

interface Props {
  items: IStoreItem[];
}

const CATEGORY_TYPE_MAP: Record<StoreCategory, IStoreItem["type"][] | null> = {
  [StoreCategoryEnum.All]: null,
  [StoreCategoryEnum.Cashspins]: ["cashspins"],
  [StoreCategoryEnum.Freespins]: ["freespins"],
  [StoreCategoryEnum.Money]: ["bonus", "cash"],
};

const StoreGrid: FC<Props> = ({ items }) => {
  const [activeCategory, setActiveCategory] = useState<StoreCategory>(StoreCategoryEnum.All);

  const filteredItems = useMemo(() => {
    const types = CATEGORY_TYPE_MAP[activeCategory];
    if (!types) return items;
    return items.filter((item) => types.includes(item.type));
  }, [items, activeCategory]);

  return (
    <div className="flex flex-col gap-4 md:gap-7">
      <StoreCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <div className="flex flex-col gap-4 md:grid md:grid-cols-4 md:items-stretch md:gap-[22px] md:[row-gap:28px]">
        {filteredItems.map((item) => (
          <StoreCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default StoreGrid;
