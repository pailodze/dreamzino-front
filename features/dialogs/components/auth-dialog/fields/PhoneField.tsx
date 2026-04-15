import { Key } from "react";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";
import { Select, SelectItem } from "@heroui/select";
import PhoneGlyph from "@/components/ui/icons/glyphs/PhoneGlyph";
import Flag from "@/components/ui/Flag";
import { COUNTRY_DIAL_CODES } from "@/lib/country-dial-codes";

type SharedSelection = "all" | Set<Key>;

interface Props<T extends FieldValues> {
    control: Control<T>;
    phoneName: FieldPath<T>;
    countryCodeName: FieldPath<T>;
    placeholder?: string;
}

const ChevronDown = () => (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const PhoneField = <T extends FieldValues>({
    control, phoneName, countryCodeName, placeholder = "Phone",
}: Props<T>) => (
    <Controller
        name={phoneName}
        control={control}
        render={({ field: phoneField, fieldState }) => (
            <Controller
                name={countryCodeName}
                control={control}
                render={({ field: ccField }) => {
                    const ccValue = ccField.value as string | undefined;
                    const selected = COUNTRY_DIAL_CODES.find(c => c.code === ccValue);
                    const hasCode = !!ccValue;
                    return (
                        <div className="flex flex-col gap-2 w-full">
                            <div
                                className={`flex items-center h-12 rounded-xl bg-[#151822] border ${fieldState.error ? "border-error" : "border-secondary-stroke focus-within:border-primary/60"} pl-3 pr-4 gap-3 transition-colors`}
                            >
                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                    <span className="text-secondary-icon flex items-center justify-center w-[14px] h-[14px]"><PhoneGlyph/></span>
                                    <div className="flex items-center pr-3 py-1.5 border-r border-secondary-stroke">
                                        <Select
                                            aria-label="Phone country code"
                                            isVirtualized={false}
                                            selectedKeys={ccValue ? [ccValue] : []}
                                            onSelectionChange={(keys: SharedSelection) => {
                                                const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                                                ccField.onChange(v.toString());
                                            }}
                                            selectionMode="single"
                                            selectorIcon={<ChevronDown/>}
                                            placeholder="Code"
                                            renderValue={() => hasCode ? (
                                                <span className="font-montserrat font-semibold text-[14px] leading-[1.5em] text-white whitespace-nowrap">
                                                    {selected?.dialCode}
                                                </span>
                                            ) : null}
                                            classNames={{
                                                base: "w-auto min-w-0 flex-shrink-0",
                                                mainWrapper: "h-auto",
                                                trigger: "!bg-transparent data-[hover=true]:!bg-transparent !border-0 !shadow-none !min-h-0 !h-auto !p-0 !gap-2 rounded-none",
                                                innerWrapper: "!w-auto !p-0",
                                                value: "!font-montserrat !font-semibold !text-[14px] group-data-[has-value=true]:!text-white data-[has-value=false]:!text-text-secondary",
                                                selectorIcon: "text-secondary-icon !static !w-[10px] !h-[6px]",
                                                popoverContent: "bg-card-mid rounded-xl min-w-[280px]",
                                                listbox: "p-1 max-h-[240px]",
                                                listboxWrapper: "max-h-[240px]",
                                            }}
                                            popoverProps={{ offset: 8 }}
                                        >
                                            {COUNTRY_DIAL_CODES.map(c => (
                                                <SelectItem
                                                    key={c.code}
                                                    textValue={`${c.name} ${c.dialCode}`}
                                                    classNames={{
                                                        base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light py-1.5 px-2",
                                                        title: "font-montserrat font-semibold text-[14px] text-white flex items-center gap-2",
                                                    }}
                                                >
                                                    <Flag code={c.code} name={c.name} size={16}/>
                                                    <span className="min-w-[42px] flex-shrink-0">{c.dialCode}</span>
                                                    <span className="text-[12px] text-text-secondary truncate">{c.name}</span>
                                                </SelectItem>
                                            ))}
                                        </Select>
                                    </div>
                                </div>
                                <input
                                    {...phoneField}
                                    value={(phoneField.value as string | undefined) ?? ""}
                                    onChange={(e) => phoneField.onChange(e.target.value.replace(/\D/g, ""))}
                                    type="tel"
                                    inputMode="numeric"
                                    placeholder={placeholder}
                                    className="flex-1 min-w-0 h-full bg-transparent border-0 outline-none font-montserrat font-semibold text-[14px] leading-[1.5em] text-white placeholder:text-text-secondary"
                                />
                            </div>
                            {fieldState.error?.message && (
                                <span className="font-montserrat font-semibold text-[12.8px] text-error">
                                    {fieldState.error.message}
                                </span>
                            )}
                        </div>
                    );
                }}
            />
        )}
    />
);

export default PhoneField;
