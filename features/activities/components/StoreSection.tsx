"use client";

import { FC, useRef } from "react";
import { useTranslations } from "next-intl";
import type { IStoreItem } from "@/types/store-item";
import ActivitiesSectionHeader from "./ActivitiesSectionHeader";
import StoreCard from "./StoreCard";

interface Props {
  items: IStoreItem[];
}

const StoreSection: FC<Props> = ({ items }) => {
  const t = useTranslations("activities.store");
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col gap-[14px] md:gap-[18px]">
      <ActivitiesSectionHeader
        title={t("title")}
        actionLabel={t("viewStore")}
        scrollRef={scrollRef}
      />
      <div
        ref={scrollRef}
        className="flex flex-col gap-4 md:flex-row md:gap-[22px] md:overflow-x-auto md:scrollbar-hide"
      >
        {items.map((item) => (
          <div key={item.id} className="md:w-[302px] md:flex-shrink-0">
            <StoreCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoreSection;
