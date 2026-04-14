"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Table as HeroUITable,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import { TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT } from "@/shared/components/Typography/constants/typography-map";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { HEADING_TYPE_CONFIG } from "@/shared/components/Heading/constants/heading-type-classname.constants";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import { IColumn } from "@/shared/components/Table/types/interfaces/column.interface";
import LoadMoreButton from "@/shared/components/Table/components/LoadMoreButton/LoadMoreButton";
import { generateUUID } from "@/shared/helpers/generate-uuid";
import clsx from "clsx";
import EmptyContent from "@/shared/components/Table/components/EmptyContent/EmptyContent";
import {Dispatch, SetStateAction} from "react";
import {useTranslations} from "next-intl";

interface Props<T extends Record<string, any>> {
  columns: IColumn<T>[];
  rows: T[];
  shouldHavePagination?: boolean;
  hasNextPage?: boolean;
  onRowClick?: (item: T) => void;
  rowClassName?: string;
  className?: string;
  shouldReflectSizeChangeInQueryParams?: boolean;
  filters?: { [key: string]: string };
  setFilters?: Dispatch<SetStateAction<{ [key: string]: string }>>;
}

const Table = <T extends Record<string, any>>(props: Props<T>) => {
  const shouldReflectSizeChangeInQueryParams =
    props.shouldReflectSizeChangeInQueryParams ?? true;
  const onRowClick = (item: T) => {
    props.onRowClick?.(item);
  };
  const t = useTranslations();

  return (
    <div className="flex flex-col items-center gap-6">
      <HeroUITable
        className={clsx("p-0", props.className)}
        radius={"none"}
        classNames={{
          wrapper: "bg-transparent shadow-none p-0 gap-6 no-scrollbar",
          th: `bg-transparent ${TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[TypographyTypeEnum.BodyFourMedium]} text-text-contrast h-fit px-4 py-[8px]`,
          tr: "border-b-1 border-stroke-light",
          td: `px-4 py-[15px] ${HEADING_TYPE_CONFIG[HeadingTypeEnum.HeadlineFiveMedium]} text-text-contrast whitespace-nowrap`,
        }}
      >
        <TableHeader columns={props.columns}>
          {(column) => (
            <TableColumn align={column.align} key={column.key}>
              {t(column.label)}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody emptyContent={<EmptyContent />} items={props.rows}>
          {(item) => (
            <TableRow
              onClick={() => onRowClick(item)}
              className={clsx(props.rowClassName)}
              key={generateUUID()}
            >
              {(columnKey) => {
                const column = props.columns.find(
                  (column) => column.key === columnKey,
                );
                const renderFn = column?.render;

                return (
                  <TableCell>
                    {renderFn ? renderFn(item) : item[columnKey]}
                  </TableCell>
                );
              }}
            </TableRow>
          )}
        </TableBody>
      </HeroUITable>
      {props.shouldHavePagination && props.hasNextPage && (
        <LoadMoreButton
          shouldReflectChangesInQueryParams={
            shouldReflectSizeChangeInQueryParams
          }
          filters={props.filters}
          setFilters={props.setFilters}
        />
      )}
    </div>
  );
};

export default Table;
