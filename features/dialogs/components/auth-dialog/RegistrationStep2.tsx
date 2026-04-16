import { FC, useMemo } from "react";
import { Control, useWatch } from "react-hook-form";
import { CalendarDate } from "@internationalized/date";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

import UserGlyph from "@/components/ui/icons/glyphs/UserGlyph";
import PostcodeGlyph from "@/components/ui/icons/glyphs/PostcodeGlyph";
import AddressGlyph from "@/components/ui/icons/glyphs/AddressGlyph";
import CalendarGlyph from "@/components/ui/icons/glyphs/CalendarGlyph";
import PhoneGlyph from "@/components/ui/icons/glyphs/PhoneGlyph";
import Flag from "@/components/ui/Flag";
import CurrencyIcon from "@/components/ui/CurrencyIcon";

import IconInput from "@/components/ui/icon-input/IconInput";
import IconSelect, { IconSelectOption } from "@/components/ui/icon-select/IconSelect";
import PhoneInput from "@/components/ui/phone-input/PhoneInput";
import DatePickerSelect from "@/components/ui/date-picker-select/DatePickerSelect";

import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import { GENDER_OPTIONS } from "@/features/dialogs/constants/auth-dialog/genders";
import { useCurrencies } from "@/features/dialogs/hooks/auth-dialog/use-currencies";
import { useCountries } from "@/features/dialogs/hooks/auth-dialog/use-countries";

const MIN_AGE_YEARS = 18;

interface Props {
    control: Control<IAuthForm>;
    isLoading: boolean;
    isFormValid: boolean;
    errorMessage?: string;
}

const RegistrationStep2: FC<Props> = ({ control, isLoading, isFormValid, errorMessage }) => {
    const { currencies } = useCurrencies();
    const { countries } = useCountries();

    const countryOptions = useMemo<IconSelectOption[]>(
        () => countries.map(c => ({
            key: c.isoCode,
            label: c.name,
            leading: <Flag code={c.isoCode} name={c.name} size={16}/>,
        })),
        [countries]
    );

    const genderOptions = useMemo<IconSelectOption[]>(
        () => GENDER_OPTIONS.map(o => ({ key: o.value, label: o.label })),
        []
    );

    const currencyOptions = useMemo<IconSelectOption[]>(
        () => currencies.map(c => ({
            key: String(c.id),
            label: c.name,
            leading: <CurrencyIcon name={c.name} size={16}/>,
        })),
        [currencies]
    );

    const currencyId = useWatch({ control, name: "currencyId" });
    const selectedCurrency = currencies.find(c => c.id === currencyId);

    const dobMaxDate = useMemo(() => {
        const now = new Date();
        return new CalendarDate(now.getFullYear() - MIN_AGE_YEARS, now.getMonth() + 1, now.getDate());
    }, []);

    return (
        <div className="flex flex-col gap-4">
            {errorMessage && (
                <div className="bg-error/10 border border-error/30 rounded-xl p-3 font-montserrat text-[14px] text-error">
                    {errorMessage}
                </div>
            )}

            {/* First / Last name */}
            <div className="flex flex-col md:flex-row gap-4">
                <IconInput control={control} name="firstName" placeholder="First Name" icon={<UserGlyph/>}/>
                <IconInput control={control} name="lastName" placeholder="Last Name" icon={<UserGlyph/>}/>
            </div>

            {/* DOB / Gender */}
            <div className="flex flex-row gap-4">
                <div className="flex-1 min-w-0 basis-0">
                    <DatePickerSelect
                        control={control}
                        name="dateOfBirth"
                        placeholder="Date of birth"
                        icon={<CalendarGlyph/>}
                        maxDate={dobMaxDate}
                    />
                </div>
                <div className="flex-1 min-w-0 basis-0">
                    <IconSelect
                        control={control}
                        name="gender"
                        placeholder="Gender"
                        options={genderOptions}
                    />
                </div>
            </div>

            {/* Phone / Postcode */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 min-w-0 basis-0">
                    <PhoneInput
                        control={control}
                        phoneName="phone"
                        countryCodeName="phoneCountryCode"
                        icon={<PhoneGlyph/>}
                    />
                </div>
                <div className="flex-1 min-w-0 basis-0">
                    <IconInput control={control} name="zipCode" placeholder="Postcode" icon={<PostcodeGlyph/>}/>
                </div>
            </div>

            <IconInput control={control} name="address" placeholder="Address" icon={<AddressGlyph/>}/>

            {/* Country / Currency */}
            <div className="flex flex-row gap-4">
                <div className="flex-1 min-w-0 basis-0">
                    <IconSelect
                        control={control}
                        name="country"
                        placeholder="Country"
                        options={countryOptions}
                        popoverMinWidth={280}
                        renderSelected={(opt) => (
                            <>
                                <Flag code={opt.key} name={opt.label} size={20}/>
                                <span>{opt.label}</span>
                            </>
                        )}
                    />
                </div>
                <div className="flex-1 min-w-0 basis-0">
                    <IconSelect
                        control={control}
                        name="currencyId"
                        placeholder="Currency"
                        options={currencyOptions}
                        toKey={(v) => (v ? String(v) : undefined)}
                        coerce={(v) => {
                            const n = Number(v);
                            return Number.isNaN(n) ? undefined : n;
                        }}
                        startContent={selectedCurrency ? <CurrencyIcon name={selectedCurrency.name} size={20}/> : undefined}
                        renderSelected={(opt) => <span>{opt.label}</span>}
                    />
                </div>
            </div>

            <IconInput control={control} name="city" placeholder="City"/>

            <div className="flex justify-center pt-2">
                <Button
                    variant={ButtonVariantEnum.Secondary}
                    size={ButtonSizeEnum.Medium}
                    type="submit"
                    isLoading={isLoading}
                    isDisabled={!isFormValid}
                    className="w-full md:w-auto md:min-w-[170px]"
                >
                    Create Account
                </Button>
            </div>
        </div>
    );
};

export default RegistrationStep2;
