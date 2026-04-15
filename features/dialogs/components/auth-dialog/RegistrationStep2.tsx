import { FC, Key, useMemo } from "react";
import { Control, Controller, UseFormTrigger } from "react-hook-form";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";
import { Select, SelectItem } from "@heroui/select";
import { Popover, PopoverTrigger, PopoverContent } from "@heroui/popover";
import { Calendar } from "@heroui/calendar";
import { parseDate, CalendarDate, type DateValue } from "@internationalized/date";
import dayjs from "dayjs";
import SelectChevronIcon from "@/components/ui/icons/SelectChevronIcon";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import { COUNTRY_DIAL_CODES } from "@/lib/country-dial-codes";
import { GENDER_OPTIONS } from "@/features/dialogs/constants/auth-dialog/genders";
import { useCurrencies } from "@/features/dialogs/hooks/auth-dialog/use-currencies";
import { toKebabCase } from "@/lib/to-kebab-case";

type SharedSelection = "all" | Set<Key>;

interface Props {
    control: Control<IAuthForm>;
    trigger: UseFormTrigger<IAuthForm>;
    isLoading: boolean;
    isFormValid: boolean;
    errorMessage?: string;
}

const UserGlyph = () => (
    <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.5 7.5c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3Zm0 1.2c-2.003 0-6 1.005-6 3v1.2c0 .332.268.6.6.6h10.8a.6.6 0 0 0 .6-.6V11.7c0-1.995-3.997-3-6-3Z" fill="currentColor"/>
    </svg>
);

const CalendarGlyph = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.2 0v1.75H2.84C1.82 1.75 1 2.536 1 3.5v8.75c0 .964.82 1.75 1.84 1.75h8.32c1.02 0 1.84-.786 1.84-1.75V3.5c0-.964-.82-1.75-1.84-1.75H9.8V0h-1.4v1.75H5.6V0H4.2Zm-1.4 5.25h8.4v7h-8.4v-7Zm1.65 1.11a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36V6.72c0-.2-.16-.36-.35-.36h-1.1Zm3.5 0a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36V6.72c0-.2-.16-.36-.35-.36h-1.1Zm3.5 0a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36V6.72c0-.2-.16-.36-.35-.36h-1.1Zm-7 3.5a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36v-1.08c0-.2-.16-.36-.35-.36h-1.1Zm3.5 0a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36v-1.08c0-.2-.16-.36-.35-.36h-1.1Zm3.5 0a.36.36 0 0 0-.35.36v1.08c0 .2.16.36.35.36h1.1c.19 0 .35-.16.35-.36v-1.08c0-.2-.16-.36-.35-.36h-1.1Z" fill="currentColor"/>
    </svg>
);

const PhoneGlyph = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2.92 6.064a10.24 10.24 0 0 0 4.45 4.45l1.486-1.486a.67.67 0 0 1 .69-.162 7.72 7.72 0 0 0 2.415.385c.368 0 .669.3.669.669v2.357a.67.67 0 0 1-.669.669C5.4 12.946 0 7.547 0 1c0-.368.3-.669.669-.669h2.364c.368 0 .669.3.669.669 0 .839.134 1.65.385 2.415a.67.67 0 0 1-.162.69L2.92 6.064Z" fill="currentColor"/>
    </svg>
);

const PostcodeGlyph = () => (
    <svg width="16" height="4" viewBox="0 0 16 4" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="4.3" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="8.7" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
        <rect x="13" y="0.5" width="3" height="3" rx="0.5" fill="currentColor"/>
    </svg>
);

const AddressGlyph = () => (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M6.5 0C2.91 0 0 2.91 0 6.5c0 4.875 6.5 9.5 6.5 9.5S13 11.375 13 6.5C13 2.91 10.09 0 6.5 0Zm0 8.84A2.34 2.34 0 1 1 6.5 4.16a2.34 2.34 0 0 1 0 4.68Z" fill="currentColor"/>
    </svg>
);

const CoinGlyph = () => (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 0a7 7 0 1 0 0 14A7 7 0 0 0 7 0Zm.68 10.4v.88H6.4v-.85c-.86-.07-1.69-.38-2.24-.81l.48-1.04c.58.4 1.34.68 2.05.71V7.55c-1.2-.29-2.37-.7-2.37-2.06 0-1.06.77-1.98 2.08-2.2V2.4h1.28v.87c.67.05 1.35.23 1.87.5l-.44 1.05c-.48-.22-1-.37-1.47-.43v1.78c1.2.28 2.38.68 2.38 2.03 0 1.04-.76 1.97-2.04 2.21Z" fill="currentColor"/>
    </svg>
);

const flagUrl = (code: string) => `https://hatscripts.github.io/circle-flags/flags/${code.toLowerCase()}.svg`;

const Flag: FC<{ code: string; name: string; size?: number }> = ({ code, name, size = 16 }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
        src={flagUrl(code)}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover flex-shrink-0"
        style={{ width: size, height: size }}
    />
);

const CurrencyIcon: FC<{ name: string; size?: number }> = ({ name, size = 16 }) => {
    if (!name) return <span className="text-secondary-icon flex-shrink-0"><CoinGlyph/></span>;
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={`/icons/crypto/${toKebabCase(name)}.svg`}
            alt={name}
            width={size}
            height={size}
            className="rounded-full flex-shrink-0"
            style={{ width: size, height: size }}
        />
    );
};

const fieldWrapper =
    "group flex items-center gap-3 h-12 rounded-xl bg-[#151822] border border-secondary-stroke hover:border-secondary-stroke px-4 transition-colors focus-within:border-primary/60";
const fieldWrapperError =
    "group flex items-center gap-3 h-12 rounded-xl bg-[#151822] border border-error px-4";
const iconClass = "text-secondary-icon flex-shrink-0 flex items-center justify-center w-[14px]";
const inputClass =
    "flex-1 min-w-0 h-full bg-transparent border-0 outline-none font-montserrat font-semibold text-[14px] text-white placeholder:text-text-secondary";

const RegistrationStep2: FC<Props> = ({ control, trigger, isLoading, isFormValid, errorMessage }) => {
    const { currencies } = useCurrencies();

    const countryItems = useMemo(
        () => COUNTRY_DIAL_CODES.map(c => ({ key: c.code, name: c.name, flag: c.flag, dialCode: c.dialCode })),
        []
    );

    return (
        <div className="flex flex-col gap-4">
            {errorMessage && (
                <div className="bg-error/10 border border-error/30 rounded-xl p-3 font-montserrat text-[14px] text-error">
                    {errorMessage}
                </div>
            )}

            {/* First Name / Last Name */}
            <div className="flex gap-4">
                <Controller
                    name="firstName"
                    control={control}
                    render={({ field, fieldState }) => (
                        <div className="flex-1 flex flex-col gap-2">
                            <div className={fieldState.error ? fieldWrapperError : fieldWrapper}>
                                <span className={iconClass}><UserGlyph/></span>
                                <input
                                    {...field}
                                    value={field.value ?? ""}
                                    type="text"
                                    placeholder="First Name"
                                    className={inputClass}
                                />
                            </div>
                            {fieldState.error && (
                                <span className="font-montserrat font-semibold text-[12.8px] text-error">
                                    {fieldState.error.message}
                                </span>
                            )}
                        </div>
                    )}
                />
                <Controller
                    name="lastName"
                    control={control}
                    render={({ field, fieldState }) => (
                        <div className="flex-1 flex flex-col gap-2">
                            <div className={fieldState.error ? fieldWrapperError : fieldWrapper}>
                                <span className={iconClass}><UserGlyph/></span>
                                <input
                                    {...field}
                                    value={field.value ?? ""}
                                    type="text"
                                    placeholder="Last Name"
                                    className={inputClass}
                                />
                            </div>
                            {fieldState.error && (
                                <span className="font-montserrat font-semibold text-[12.8px] text-error">
                                    {fieldState.error.message}
                                </span>
                            )}
                        </div>
                    )}
                />
            </div>

            {/* Date of Birth / Gender */}
            <div className="flex gap-4">
                <div className="flex-1">
                    <Controller
                        name="dateOfBirth"
                        control={control}
                        render={({ field, fieldState }) => {
                            let dateValue: DateValue | null = null;
                            if (field.value) {
                                try { dateValue = parseDate(field.value); } catch { dateValue = null; }
                            }
                            const maxDob = new CalendarDate(new Date().getFullYear() - 18, new Date().getMonth() + 1, new Date().getDate());
                            const displayText = field.value ? dayjs(field.value).format("DD / MM / YYYY") : "Date of birth";
                            const hasValue = !!field.value;
                            return (
                                <Popover placement="bottom-start" offset={6} shouldCloseOnBlur>
                                    <PopoverTrigger>
                                        <button
                                            type="button"
                                            className={`${fieldState.error ? fieldWrapperError : fieldWrapper} w-full justify-between cursor-pointer`}
                                        >
                                            <span className={iconClass}><CalendarGlyph/></span>
                                            <span className={`flex-1 text-left font-montserrat font-semibold text-[14px] ${hasValue ? "text-white" : "text-text-secondary"}`}>
                                                {displayText}
                                            </span>
                                            <SelectChevronIcon className="w-4 h-4 text-secondary-icon flex-shrink-0"/>
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="bg-card-mid rounded-xl p-0 border-0">
                                        <Calendar
                                            aria-label="Date of birth"
                                            value={dateValue}
                                            onChange={(v) => field.onChange(v ? v.toString() : "")}
                                            maxValue={maxDob}
                                            showMonthAndYearPickers
                                            classNames={{
                                                base: "bg-card-mid shadow-none",
                                                headerWrapper: "bg-card-mid",
                                                gridHeader: "bg-card-mid shadow-none",
                                            }}
                                        />
                                    </PopoverContent>
                                </Popover>
                            );
                        }}
                    />
                </div>

                <div className="flex-1">
                    <Controller
                        name="gender"
                        control={control}
                        render={({ field, fieldState }) => {
                            const selected = GENDER_OPTIONS.find(o => o.value === field.value);
                            return (
                            <Select
                                aria-label="Gender"
                                isVirtualized={false}
                                selectedKeys={field.value ? [field.value] : []}
                                onSelectionChange={(keys: SharedSelection) => {
                                    const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                                    field.onChange(v.toString());
                                }}
                                selectionMode="single"
                                selectorIcon={<SelectChevronIcon className="w-4 h-4"/>}
                                placeholder="Gender"
                                isInvalid={!!fieldState.error}
                                renderValue={() => (
                                    <span className="font-montserrat font-semibold text-[14px] text-white">{selected?.label}</span>
                                )}
                                classNames={{
                                    base: "w-full",
                                    trigger: `h-12 !min-h-12 !bg-[#151822] border rounded-xl px-4 shadow-none data-[hover=true]:!bg-[#151822] ${fieldState.error ? "!border-error" : "border-secondary-stroke"}`,
                                    value: "!font-montserrat !font-semibold !text-[14px] group-data-[has-value=true]:!text-white data-[has-value=false]:!text-text-secondary",
                                    selectorIcon: "text-secondary-icon",
                                    popoverContent: "bg-card-mid rounded-xl",
                                    listbox: "p-1",
                                }}
                                popoverProps={{ offset: 4 }}
                            >
                                {GENDER_OPTIONS.map(opt => (
                                    <SelectItem
                                        key={opt.value}
                                        classNames={{
                                            base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light",
                                            title: "font-montserrat font-semibold text-[14px] text-white",
                                        }}
                                    >
                                        {opt.label}
                                    </SelectItem>
                                ))}
                            </Select>
                            );
                        }}
                    />
                </div>
            </div>

            {/* Phone / Postcode */}
            <div className="flex gap-4">
                <div className="flex-1 min-w-0 basis-0">
                    <Controller
                        name="phone"
                        control={control}
                        render={({ field: phoneField, fieldState }) => (
                            <Controller
                                name="phoneCountryCode"
                                control={control}
                                render={({ field: ccField }) => {
                                    const selected = COUNTRY_DIAL_CODES.find(c => c.code === ccField.value);
                                    const hasCode = !!ccField.value;
                                    return (
                                        <div
                                            className={`flex items-center h-12 rounded-xl bg-[#151822] border ${fieldState.error ? "border-error" : "border-secondary-stroke focus-within:border-primary/60"} pl-3 pr-4 gap-3 transition-colors`}
                                        >
                                            {/* Left group: icon + code + chevron with right divider (pr-3 py-1.5) */}
                                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                                <span className="text-secondary-icon flex items-center justify-center w-[14px] h-[14px]"><PhoneGlyph/></span>
                                                <div className="flex items-center pr-3 py-1.5 border-r border-secondary-stroke">
                                                    <Select
                                                        aria-label="Phone country code"
                                                        isVirtualized={false}
                                                        selectedKeys={ccField.value ? [ccField.value] : []}
                                                        onSelectionChange={(keys: SharedSelection) => {
                                                            const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                                                            ccField.onChange(v.toString());
                                                            trigger("phone");
                                                        }}
                                                        selectionMode="single"
                                                        selectorIcon={
                                                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                            </svg>
                                                        }
                                                        placeholder="Code"
                                                        renderValue={() => hasCode ? (
                                                            <span className="font-montserrat font-semibold text-[14px] leading-[1.5em] text-white whitespace-nowrap">{selected?.dialCode}</span>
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
                                                        {countryItems.map(c => (
                                                            <SelectItem
                                                                key={c.key}
                                                                textValue={`${c.name} ${c.dialCode}`}
                                                                classNames={{
                                                                    base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light py-1.5 px-2",
                                                                    title: "font-montserrat font-semibold text-[14px] text-white flex items-center gap-2",
                                                                }}
                                                            >
                                                                <Flag code={c.key} name={c.name} size={16}/>
                                                                <span className="min-w-[42px] flex-shrink-0">{c.dialCode}</span>
                                                                <span className="text-[12px] text-text-secondary truncate">{c.name}</span>
                                                            </SelectItem>
                                                        ))}
                                                    </Select>
                                                </div>
                                            </div>
                                            <input
                                                {...phoneField}
                                                value={phoneField.value ?? ""}
                                                onChange={(e) => phoneField.onChange(e.target.value.replace(/\D/g, ""))}
                                                type="tel"
                                                inputMode="numeric"
                                                placeholder="Phone"
                                                className="flex-1 min-w-0 h-full bg-transparent border-0 outline-none font-montserrat font-semibold text-[14px] leading-[1.5em] text-white placeholder:text-text-secondary"
                                            />
                                        </div>
                                    );
                                }}
                            />
                        )}
                    />
                </div>

                <div className="flex-1 min-w-0 basis-0">
                    <Controller
                        name="zipCode"
                        control={control}
                        render={({ field, fieldState }) => (
                            <div className="flex flex-col gap-2">
                                <div className={fieldState.error ? fieldWrapperError : fieldWrapper}>
                                    <span className={iconClass}><PostcodeGlyph/></span>
                                    <input
                                        {...field}
                                        value={field.value ?? ""}
                                        type="text"
                                        placeholder="Postcode"
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                        )}
                    />
                </div>
            </div>

            {/* Address */}
            <Controller
                name="address"
                control={control}
                render={({ field, fieldState }) => (
                    <div className={fieldState.error ? fieldWrapperError : fieldWrapper}>
                        <span className={iconClass}><AddressGlyph/></span>
                        <input
                            {...field}
                            value={field.value ?? ""}
                            type="text"
                            placeholder="Address"
                            className={inputClass}
                        />
                    </div>
                )}
            />

            {/* Country / Currency */}
            <div className="flex gap-4">
                <div className="flex-1">
                    <Controller
                        name="country"
                        control={control}
                        render={({ field, fieldState }) => {
                            const selected = COUNTRY_DIAL_CODES.find(c => c.code === field.value);
                            return (
                                <Select
                                    aria-label="Country"
                                    isVirtualized={false}
                                    selectedKeys={field.value ? [field.value] : []}
                                    onSelectionChange={(keys: SharedSelection) => {
                                        const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                                        field.onChange(v.toString());
                                    }}
                                    selectionMode="single"
                                    selectorIcon={<SelectChevronIcon className="w-4 h-4"/>}
                                    placeholder="Country"
                                    isInvalid={!!fieldState.error}
                                    renderValue={() => selected ? (
                                        <span className="font-montserrat font-semibold text-[14px] text-white flex items-center gap-3">
                                            <Flag code={selected.code} name={selected.name} size={20}/>
                                            <span>{selected.name}</span>
                                        </span>
                                    ) : null}
                                    classNames={{
                                        base: "w-full",
                                        trigger: `h-12 !min-h-12 !bg-[#151822] border rounded-xl px-4 shadow-none data-[hover=true]:!bg-[#151822] ${fieldState.error ? "!border-error" : "border-secondary-stroke"}`,
                                        value: "!font-montserrat !font-semibold !text-[14px] group-data-[has-value=true]:!text-white data-[has-value=false]:!text-text-secondary",
                                        selectorIcon: "text-secondary-icon",
                                        popoverContent: "bg-card-mid rounded-xl min-w-[280px]",
                                        listbox: "p-1 max-h-[240px]",
                                        listboxWrapper: "max-h-[240px]",
                                    }}
                                    popoverProps={{ offset: 4 }}
                                >
                                    {countryItems.map(c => (
                                        <SelectItem
                                            key={c.key}
                                            textValue={c.name}
                                            classNames={{
                                                base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light py-1.5 px-2",
                                                title: "font-montserrat font-semibold text-[14px] text-white flex items-center gap-2",
                                            }}
                                        >
                                            <Flag code={c.key} name={c.name} size={16}/>
                                            <span className="truncate">{c.name}</span>
                                        </SelectItem>
                                    ))}
                                </Select>
                            );
                        }}
                    />
                </div>

                <div className="flex-1">
                    <Controller
                        name="currencyId"
                        control={control}
                        render={({ field, fieldState }) => {
                            const selected = currencies.find(c => c.id === field.value);
                            return (
                                <Select
                                    aria-label="Currency"
                                    isVirtualized={false}
                                    selectedKeys={field.value ? [String(field.value)] : []}
                                    onSelectionChange={(keys: SharedSelection) => {
                                        const v = keys instanceof Set ? keys.values().next().value ?? "" : "";
                                        const num = Number(v);
                                        field.onChange(Number.isNaN(num) ? undefined : num);
                                    }}
                                    selectionMode="single"
                                    selectorIcon={<SelectChevronIcon className="w-4 h-4"/>}
                                    placeholder="Currency"
                                    isInvalid={!!fieldState.error}
                                    startContent={
                                        selected
                                            ? <CurrencyIcon name={selected.name} size={20}/>
                                            : <span className="text-secondary-icon flex-shrink-0"><CoinGlyph/></span>
                                    }
                                    renderValue={() => selected ? (
                                        <span className="font-montserrat font-semibold text-[14px] text-white">{selected.name}</span>
                                    ) : null}
                                    classNames={{
                                        base: "w-full",
                                        trigger: `h-12 !min-h-12 !bg-[#151822] border rounded-xl px-4 shadow-none data-[hover=true]:!bg-[#151822] gap-3 ${fieldState.error ? "!border-error" : "border-secondary-stroke"}`,
                                        value: "!font-montserrat !font-semibold !text-[14px] group-data-[has-value=true]:!text-white data-[has-value=false]:!text-text-secondary",
                                        selectorIcon: "text-secondary-icon",
                                        popoverContent: "bg-card-mid rounded-xl min-w-[220px]",
                                        listbox: "p-1 max-h-[240px]",
                                        listboxWrapper: "max-h-[240px]",
                                    }}
                                    popoverProps={{ offset: 4 }}
                                >
                                    {currencies.map(c => (
                                        <SelectItem
                                            key={String(c.id)}
                                            textValue={c.name}
                                            classNames={{
                                                base: "rounded-lg data-[hover=true]:bg-card-light data-[selectable=true]:focus:bg-card-light py-1.5 px-2",
                                                title: "font-montserrat font-semibold text-[14px] text-white flex items-center gap-2",
                                            }}
                                        >
                                            <CurrencyIcon name={c.name} size={16}/>
                                            <span className="truncate">{c.name}</span>
                                        </SelectItem>
                                    ))}
                                </Select>
                            );
                        }}
                    />
                </div>
            </div>

            {/* City */}
            <Controller
                name="city"
                control={control}
                render={({ field, fieldState }) => (
                    <div className={fieldState.error ? fieldWrapperError : fieldWrapper}>
                        <input
                            {...field}
                            value={field.value ?? ""}
                            type="text"
                            placeholder="City"
                            className={inputClass}
                        />
                    </div>
                )}
            />

            <div className="flex justify-center pt-2">
                <Button
                    variant={ButtonVariantEnum.Secondary}
                    size={ButtonSizeEnum.Medium}
                    type="submit"
                    isLoading={isLoading}
                    isDisabled={!isFormValid}
                    className="min-w-[170px]"
                >
                    Create Account
                </Button>
            </div>
        </div>
    );
};

export default RegistrationStep2;
