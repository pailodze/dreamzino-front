"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import { IWager } from "@/shared/types/interfaces/wager.interface";
import { IFilterItem } from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";
import Select from "@/app/[locale]/(main)/profile/components/Select/Select";
import NothingHere from "@/shared/components/NothingHere/NothingHere";
import WagerCard from "./WagerCard";

interface RolloverListProps {
  wagers: IWager[];
  filterItems: IFilterItem[];
}

const RolloverList: FC<RolloverListProps> = ({ wagers, filterItems }) => {
  const t = useTranslations();

  return (
    <div className="flex-1 rounded-[12px] bg-elevation p-4 md:p-5 flex flex-col gap-4 h-full backdrop-blur-[50px]">
      <div className="flex flex-col gap-4 md:gap-2.5 h-full">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className="font-gilroy font-semibold text-[16px] leading-[20px] text-white hidden md:block">
            {t("rollovers.title")}
          </h2>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filterItems.map((filter) => (
              <div key={filter.queryParamName} className="w-[138px] flex-shrink-0">
                <Select
                  label=""
                  queryParamName={filter.queryParamName}
                  selectItems={filter.selectItems}
                  shouldReflectChangesInQueryParams={true}
                  allItemsSelectedLabel={filter.label}
                />
              </div>
            ))}
          </div>
        </div>

        {wagers.length === 0 ? (
          <NothingHere />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {wagers.map((wager) => (
              <WagerCard key={wager.id} wager={wager} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RolloverList;
