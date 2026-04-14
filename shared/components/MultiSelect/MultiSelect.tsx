"use client";
import { FC, useMemo } from "react";
import {
  Select,
  SelectItem,
  type SharedSelection,
} from "@heroui/select";
type SelectionMode = "single" | "multiple" | "none";

import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Typography from "@/shared/components/Typography/Typography";
import DropdownCheckbox from "@/shared/components/MultiSelect/components/DropdownCheckbox/DropdownCheckbox";
import { IMultiSelectItem } from "@/shared/components/MultiSelect/types/interfaces/multi-select-item.interface";

type MultiSelectItemsPlaceholderDisplayment = "numeric" | "label";

interface Props {
  onChange: (selectedIds: Set<string>) => void;
  value: Set<string>;
  items: IMultiSelectItem[];
  title: string;
  itemsPlaceholderDisplayment: MultiSelectItemsPlaceholderDisplayment;
  selectionMode: SelectionMode;
}

const MultiSelect: FC<Props> = (props) => {
  const onSelectionChange = (keys: SharedSelection) => {
    if (keys === "all") {
      props.onChange(new Set(props.items.map((item) => String(item.value))));
      return;
    }
    const newSelectedKeys = keys as Set<string>;
    props.onChange(newSelectedKeys);
  };

  const selectedItems = useMemo(
    () =>
      props.items.filter((item) =>
        Array.from(props.value).includes(item.value),
      ),
    [props.items, props.value],
  );

  return (
    <Select
      aria-label={props.title}
      isVirtualized={false}
      classNames={{
        mainWrapper: "group max-h-[48px] p-0",
        trigger:
          "bg-surface-contrast-light-30 hover:!bg-hovers-1 rounded-xl !border-0 min-h-[48px] max-w-[341px] py-0  px-0 pl-4 border-[1px] border-stroke-light",
        selectorIcon:
          "bg-surface-contrast-light-20 py-1 px-2  min-h-[32px] min-w-[32px] rounded-lg group-hover:!bg-surface-contrast-black-40",
        popoverContent: "bg-surface-contrast-light-30 flex flex-col gap-",
        innerWrapper: "group-hover:!bg-hovers-1",
      }}
      renderValue={() => (
        <Typography
          type={TypographyTypeEnum.LabelTwoMedium}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          <div>
              <span className='text-text-secondary'>{props.title}:</span>{" "}
            {props.itemsPlaceholderDisplayment === "numeric"
              ? `[${selectedItems.length}]`
              : selectedItems.map((item) => item.label).join(", ")}
          </div>
        </Typography>
      )}
      startContent={
        !props.value.size && (
          <Typography
            type={TypographyTypeEnum.LabelTwoMedium}
            htmlTag={TypographyHtmlTagEnum.Div}
          >
            <div className="text-text-secondary flex items-center ">
              {props.title}:
              <span className="text-text-primary pl-1">
                {props.selectionMode === "multiple"
                  ? "All"
                  : selectedItems[0].label}
              </span>
            </div>
          </Typography>
        )
      }
      selectionMode={props.selectionMode ?? "multiple"}
      selectedKeys={props.value}
      labelPlacement="inside"
      onSelectionChange={onSelectionChange}
    >
      {props.items.map((item) => (
        <SelectItem
          classNames={{
            base: "py-3 mb-3 data-[hover=true]:!bg-hovers-1 data-[selected=true]:!bg-hovers-1 min-h-[48px] ",
            selectedIcon: "w-fit h-fit",
          }}
          startContent={
            <DropdownCheckbox
              isSelected={props.value.has(String(item.value))}
            />
          }
          key={item.value}
          textValue={item.label}
        >
          <Typography
            type={TypographyTypeEnum.BodyThreeMedium}
            htmlTag={TypographyHtmlTagEnum.Span}
          >
            {item.label}
          </Typography>
        </SelectItem>
      ))}
    </Select>
  );
};

export default MultiSelect;
