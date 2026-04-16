import { ReactNode } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { Popover, PopoverContent, PopoverTrigger } from "@heroui/popover";
import { Calendar } from "@heroui/calendar";
import { parseDate, type DateValue } from "@internationalized/date";
import dayjs from "dayjs";
import SelectChevronIcon from "@/components/ui/icons/SelectChevronIcon";

interface Props<T extends FieldValues> {
    control: Control<T>;
    name: FieldPath<T>;
    placeholder: string;
    icon?: ReactNode;
    minDate?: DateValue;
    maxDate?: DateValue;
    displayFormat?: string;
    wrapperClassName?: string;
}

const DatePickerSelect = <T extends FieldValues>({
    control, name, placeholder, icon, minDate, maxDate,
    displayFormat = "DD / MM / YYYY", wrapperClassName,
}: Props<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => {
            let dateValue: DateValue | null = null;
            if (field.value) {
                try { dateValue = parseDate(field.value as string); } catch { /* ignore */ }
            }
            const display = field.value ? dayjs(field.value as string).format(displayFormat) : placeholder;
            const filled = !!field.value;
            return (
                <div className={`flex flex-col gap-2 w-full ${wrapperClassName ?? ""}`}>
                    <Popover placement="bottom-start" offset={6} shouldCloseOnBlur>
                        <PopoverTrigger>
                            <button
                                type="button"
                                className={`flex items-center h-12 rounded-xl bg-[#151822] border pl-4 pr-4 gap-3 transition-colors ${fieldState.error ? "border-error" : "border-secondary-stroke focus-within:border-primary/60"} w-full justify-between cursor-pointer`}
                            >
                                {icon && <span className="text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px]">{icon}</span>}
                                <span className={`flex-1 text-left font-montserrat font-semibold text-[14px] ${filled ? "text-white" : "text-text-secondary"}`}>
                                    {display}
                                </span>
                                <SelectChevronIcon className="w-4 h-4 text-secondary-icon flex-shrink-0"/>
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="bg-card-mid rounded-xl p-0 border-0">
                            <Calendar
                                aria-label={placeholder}
                                value={dateValue}
                                onChange={(v) => field.onChange(v ? v.toString() : "")}
                                minValue={minDate}
                                maxValue={maxDate}
                                showMonthAndYearPickers
                                classNames={{
                                    base: "!bg-card-mid !shadow-none",
                                    header: "!bg-card-mid",
                                    headerWrapper: "!bg-card-mid after:!bg-card-mid",
                                    gridWrapper: "!bg-card-mid",
                                    grid: "!bg-card-mid",
                                    gridHeader: "!bg-card-mid !shadow-none",
                                    gridHeaderRow: "!bg-card-mid",
                                    gridHeaderCell: "!text-text-secondary",
                                    gridBody: "!bg-card-mid",
                                    gridBodyRow: "!bg-card-mid",
                                    cell: "text-white",
                                    cellButton: "data-[selected=true]:bg-primary data-[hover=true]:bg-card-light text-white data-[disabled=true]:!text-text-disabled",
                                    title: "!text-white",
                                    prevButton: "text-white data-[hover=true]:bg-card-light",
                                    nextButton: "text-white data-[hover=true]:bg-card-light",
                                    pickerWrapper: "!bg-card-mid",
                                    pickerMonthList: "!bg-card-mid",
                                    pickerYearList: "!bg-card-mid",
                                    pickerItem: "!bg-transparent data-[hover=true]:!bg-card-light data-[value=true]:!text-white",
                                    pickerHighlight: "!bg-primary/20 !border-primary",
                                    content: "!bg-card-mid",
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                    {fieldState.error?.message && (
                        <span className="font-montserrat font-semibold text-[12.8px] text-error">
                            {fieldState.error.message}
                        </span>
                    )}
                </div>
            );
        }}
    />
);

export default DatePickerSelect;
