"use client";

import clsx from "clsx";
import { Select, SelectItem } from "@heroui/select";
import { Key, ReactNode } from "react";

interface Props<T> {
  label: string;
  items: T[];
  value: T | null;
  onChange: (item: T) => void;
  getKey: (item: T) => string;
  getTextValue?: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  className?: string;
  maxListHeight?: number;
}

const ChevronIcon = (props: { className?: string }) => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={props.className}>
    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Dropdown<T>({
  label,
  items,
  value,
  onChange,
  getKey,
  getTextValue,
  renderItem,
  className,
  maxListHeight = 240,
}: Props<T>) {
  const selectedKey = value ? getKey(value) : undefined;

  return (
    <Select
      aria-label={label}
      placeholder={label}
      isVirtualized={false}
      selectionMode="single"
      selectedKeys={selectedKey ? [selectedKey] : []}
      onSelectionChange={(keys: "all" | Set<Key>) => {
        if (keys === "all") return;
        const raw = keys.values().next().value;
        if (raw == null) return;
        const item = items.find((i) => getKey(i) === String(raw));
        if (item) onChange(item);
      }}
      selectorIcon={<ChevronIcon className="text-secondary-icon" />}
      renderValue={() =>
        value ? (
          <span className="flex items-center gap-3 font-montserrat font-semibold text-[14px] leading-[21px] text-white min-w-0">
            {renderItem(value)}
          </span>
        ) : (
          <span className="font-montserrat font-semibold text-[14px] leading-[21px] text-white">{label}</span>
        )
      }
      classNames={{
        base: clsx("w-full", className),
        trigger: clsx(
          "h-12 !min-h-12 bg-card-mid rounded-[12px] px-4 shadow-none",
          "data-[hover=true]:bg-card-mid",
          "data-[open=true]:rounded-b-none aria-expanded:rounded-b-none",
        ),
        innerWrapper: "!py-0",
        value: "!font-montserrat !font-semibold !text-[14px] !leading-[21px] !text-white",
        selectorIcon: "!text-secondary-icon",
        popoverContent: "bg-card-mid rounded-t-none rounded-b-[12px] p-0 shadow-lg",
        listbox: "p-0",
        listboxWrapper: "overflow-y-auto overscroll-contain",
      }}
      popoverProps={{
        offset: 0,
        placement: "bottom-start",
        motionProps: {
          variants: {
            enter: {
              opacity: 1,
              scaleY: 1,
              transition: { duration: 0.15, ease: "easeOut" },
            },
            exit: {
              opacity: 0,
              scaleY: 0,
              transition: { duration: 0.1, ease: "easeIn" },
            },
          },
          style: { transformOrigin: "top center" },
        },
      }}
      listboxProps={{ style: { maxHeight: maxListHeight } }}
    >
      {items.map((item) => (
        <SelectItem
          key={getKey(item)}
          textValue={getTextValue ? getTextValue(item) : getKey(item)}
          classNames={{
            base: clsx(
              "rounded-none px-4 h-12 data-[hover=true]:bg-card-light",
              "data-[selectable=true]:focus:bg-card-light",
            ),
            title: "font-montserrat font-semibold text-[14px] leading-[21px] text-text-primary data-[selected=true]:text-white",
            selectedIcon: "text-primary",
          }}
        >
          <span className="flex items-center gap-3 min-w-0">{renderItem(item)}</span>
        </SelectItem>
      ))}
    </Select>
  );
}

export default Dropdown;
