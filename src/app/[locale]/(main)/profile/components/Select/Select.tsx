"use client";
import {Select as HeroUISelect, SelectItem} from "@heroui/select";
import {Dispatch, FC, SetStateAction} from "react";
import clsx from "clsx";
import Heading from "@/shared/components/Heading/Heading";
import {HeadingTypeEnum} from "@/shared/components/Heading/types/enums/heading-type.enum";
import {IFilterItem} from "@/app/[locale]/(main)/profile/types/interfaces/filter-item.interface";
import Image from "next/image";
import {useTranslations} from "next-intl";
import {useSelect} from "./hooks/use-select.hook";
import SelectedItem from "./components/SelectedItem/SelectedItem";
import SelectChevronIcon from "@/shared/components/Icons/SelectChevronIcon";

type Props = IFilterItem & {
    shouldReflectChangesInQueryParams?: boolean;
    filters?: Record<string, string>;
    setFilters?: Dispatch<SetStateAction<Record<string, string>>>;
    allItemsSelectedLabel?: string;
    triggerClassName?: string;
};

const Select: FC<Props> = (props) => {
    const {value, onValueChange, getSelectedItem} = useSelect(
        props.queryParamName,
        props.shouldReflectChangesInQueryParams,
        props.setFilters,
        props.filters,
    );
    const t = useTranslations();

    return (
        <div className="flex flex-col items-start justify-center gap-2 w-full">
            {props.label && (
                <Heading tag={'span'} type={HeadingTypeEnum.HeadlineSixMedium}>{t(props.label)}</Heading>
            )}
            <HeroUISelect
                aria-label={props.label}
                onChange={(e) => onValueChange(e.target.value)}
                selectorIcon={<SelectChevronIcon className="w-6 h-6 text-white"/>}
                popoverProps={{offset: 4}}
                renderValue={(items) => {
                    const selectedItem = getSelectedItem(items[0], props.selectItems);
                    const isAllItemsSelected = selectedItem?.value === '';
                    return (
                        selectedItem && (
                            <SelectedItem
                                label={isAllItemsSelected ? (props?.allItemsSelectedLabel ?? 'All') : selectedItem.label}
                                imageSrc={selectedItem.imageSrc}
                            />
                        )
                    );
                }}
                classNames={{
                    trigger: clsx("bg-elevation-dark !rounded-[8px] min-h-[40px] py-2 pr-2 pl-4 gap-2 data-[hover=true]:bg-[#ffffff14]", props.triggerClassName),
                    value: "font-gilroy font-medium text-[14px] leading-[16px] !text-white",
                    innerWrapper: "min-h-0 gap-2",
                    selectorIcon: "w-6 h-6 relative right-0 text-white",
                    listboxWrapper: "p-0",
                    listbox: "p-2 bg-elevation [&_ul]:gap-0",
                    helperWrapper: "gap-0",
                    mainWrapper: "gap-0",
                    popoverContent: "p-0 bg-transparent mt-1 !rounded-[8px]",
                }}
                selectedKeys={[value || props.selectItems[0].value]}
            >
                {props.selectItems.map((item) => (
                    <SelectItem
                        hideSelectedIcon={true}
                        unselectable={"on"}
                        className="py-1 px-2 rounded-[4px] bg-transparent data-[hover=true]:bg-[#FFFFFF14] data-[selectable=true]:focus:bg-[#FFFFFF14]"
                        classNames={{
                            title: "font-gilroy font-medium text-[14px] leading-[18px] text-white flex items-center gap-2",
                        }}
                        key={item.value}
                        textValue={item.label}
                    >
                        {item.imageSrc && (
                            <Image src={item.imageSrc} width={16} height={16} alt={""}/>
                        )}
                        {t(item.label)}
                    </SelectItem>
                ))}
            </HeroUISelect>
        </div>
    );
};

export default Select;
