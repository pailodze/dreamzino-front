"use client";

import { ReactNode } from "react";
import { IFilterItem } from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";
import NothingHere from "@/components/common/nothing-here/NothingHere";
import clsx from "clsx";
import Select from "@/app/[locale]/(main)/profile/components/Select/Select";

interface DataTableProps<T> {
  data: T[];
  filterItems: IFilterItem[];
  title: string;
  columns: string[];
  gridColumns?: string;
  className?: string;
  renderDesktopRow: (item: T) => ReactNode;
  renderMobileCard: (item: T) => ReactNode;
  getItemKey: (item: T) => string | number;
  shouldHaveBlur?: boolean;
  headingClassName?: string;
}

function DataTable<T>({
  data,
  filterItems,
  title,
  columns,
  gridColumns = "grid-cols-5",
  renderDesktopRow,
  renderMobileCard,
  getItemKey,
  className,
  headingClassName,
  shouldHaveBlur = true,
}: DataTableProps<T>) {
  return (
    <div className={clsx("flex-1 rounded-[12px] bg-elevation p-4 md:p-5 flex flex-col gap-4 h-full", className, {
      "backdrop-blur-[50px]": shouldHaveBlur,
    })}>
      <div className="flex flex-col gap-4 md:gap-2.5 h-full">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h2 className={clsx("font-gilroy font-semibold text-[16px] leading-[20px] text-white hidden md:block", headingClassName)}>
            {title}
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

        {!data.length && (
          <div className="md:hidden">
            <NothingHere />
          </div>
        )}

        <div className="flex flex-col gap-2 md:hidden">
          {data.map((item) => (
            <div key={getItemKey(item)}>{renderMobileCard(item)}</div>
          ))}
        </div>

        <div className="rounded-[8px] overflow-hidden hidden md:flex flex-col gap-2">
          <div className={`hidden md:grid ${gridColumns} px-6 py-3.5 rounded-[8px] bg-elevation-dark`}>
            {columns.map((column, index) => (
              <span
                key={index}
                className="w-full font-gilroy font-normal text-[14px] leading-[18px] text-white min-w-[177.8px] flex-shrink-0"
              >
                {column}
              </span>
            ))}
          </div>

          {!data.length && <NothingHere />}

          {data.map((item) => (
            <div key={getItemKey(item)}>{renderDesktopRow(item)}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DataTable;
