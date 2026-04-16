import { Key, ReactNode } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { Select, SelectItem } from "@heroui/select";
import SelectChevronIcon from "@/components/ui/icons/SelectChevronIcon";

type SharedSelection = "all" | Set<Key>;

export interface IconSelectOption {
    key: string;
    label: string;
    leading?: ReactNode;
    trailing?: ReactNode;
    textValue?: string;
}

interface Props<T extends FieldValues> {
    control: Control<T>;
    name: FieldPath<T>;
    placeholder: string;
    options: IconSelectOption[];
    renderSelected?: (opt: IconSelectOption) => ReactNode;
    startContent?: ReactNode;
    coerce?: (raw: string) => unknown;
    toKey?: (value: unknown) => string | undefined;
    popoverMinWidth?: number;
    wrapperClassName?: string;
}

const IconSelect = <T extends FieldValues>({
    control, name, placeholder, options, renderSelected, startContent, coerce, toKey,
    popoverMinWidth = 220, wrapperClassName,
}: Props<T>) => (
    <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => {
            const key = toKey ? toKey(field.value) : (field.value ? String(field.value) : undefined);
            const selected = options.find(o => o.key === key);
            return (
                <div className={`flex flex-col gap-2 w-full ${wrapperClassName ?? ""}`}>
                    <Select
                        aria-label={placeholder}
                        isVirtualized={false}
                        selectedKeys={key ? [key] : []}
                        onSelectionChange={(keys: SharedSelection) => {
                            const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                            field.onChange(coerce ? coerce(v.toString()) : v.toString());
                        }}
                        selectionMode="single"
                        selectorIcon={<SelectChevronIcon className="w-4 h-4"/>}
                        placeholder={placeholder}
                        isInvalid={!!fieldState.error}
                        startContent={startContent}
                        renderValue={() => selected ? (
                            <span className="font-montserrat font-semibold text-[14px] text-white flex items-center gap-3">
                                {renderSelected ? renderSelected(selected) : selected.label}
                            </span>
                        ) : null}
                        classNames={{
                            base: "w-full",
                            trigger: `h-12 !min-h-12 !bg-[#151822] border rounded-xl px-4 shadow-none data-[hover=true]:!bg-[#151822] gap-3 ${fieldState.error ? "!border-error" : "border-secondary-stroke"}`,
                            value: "!font-montserrat !font-semibold !text-[14px] group-data-[has-value=true]:!text-white data-[has-value=false]:!text-text-secondary",
                            selectorIcon: "text-secondary-icon",
                            popoverContent: `bg-card-mid rounded-xl`,
                            listbox: "p-1",
                            listboxWrapper: "max-h-[240px] overflow-y-auto overscroll-contain",
                        }}
                        popoverProps={{ offset: 4, style: { minWidth: popoverMinWidth } }}
                    >
                        {options.map(opt => (
                            <SelectItem
                                key={opt.key}
                                textValue={opt.textValue ?? opt.label}
                                classNames={{
                                    base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light py-1.5 px-2",
                                    title: "font-montserrat font-semibold text-[14px] text-white flex items-center gap-2",
                                }}
                            >
                                {opt.leading}
                                <span className="truncate flex-1">{opt.label}</span>
                                {opt.trailing}
                            </SelectItem>
                        ))}
                    </Select>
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

export default IconSelect;
