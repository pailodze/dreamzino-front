'use client'
import Dialog from "@/features/dialogs/components/Dialog";
import {FC, Key, useState, useCallback, useEffect, useRef, useMemo} from "react";

type SharedSelection = "all" | Set<Key>;
import {IDialogProps} from "@/types/dialog-props";
import TextInput from "@/components/ui/inputs/TextInput";
import {useForm, Controller, type Resolver} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import Button from "@/components/ui/button/Button";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size";
import {campaignClaimService} from "@/features/promotions/services/campaign-claim";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {useTranslations} from "next-intl";
import {Select, SelectItem} from "@heroui/select";
import SelectChevronIcon from "@/components/ui/icons/SelectChevronIcon";
import {COUNTRY_DIAL_CODES} from "@/lib/country-dial-codes";
import {getCookie} from "cookies-next/client";
import useAuthStore from "@/store/auth";
import {gtag} from "@/lib/services/analytics";
import {amp} from "@/lib/services/analytics-v2";
import {COOKIE_NAMES} from "@/config";

interface ClaimBonusByPhoneOtpDialogProps extends IDialogProps {
    promoCode?: string;
    claimBonus?: boolean;
    onSuccess?: () => void;
}

interface PhoneOtpForm {
    phoneNumber: string;
    otpCode: string;
}

/**
 * Parse a full phone number (e.g. "+447123456789") into a matching country code and local number.
 * Tries longest dial codes first to avoid false matches (e.g. +1 vs +1264).
 */
const parsePhoneNumber = (phone: string): { countryCode: string; localNumber: string } | null => {
    if (!phone) return null;
    const sorted = [...COUNTRY_DIAL_CODES].sort((a, b) => b.dialCode.length - a.dialCode.length);
    for (const country of sorted) {
        if (phone.startsWith(country.dialCode)) {
            return { countryCode: country.code, localNumber: phone.slice(country.dialCode.length) };
        }
    }
    return null;
};

const ClaimBonusByPhoneOtpDialog: FC<ClaimBonusByPhoneOtpDialogProps> = (props) => {
    const {close} = useDialog();
    const t = useTranslations('phoneOtp');
    const user = useAuthStore(s => s.user);

    const prefill = useMemo(() => {
        if (user?.phoneNumber) return parsePhoneNumber(user.phoneNumber);
        return null;
    }, [user?.phoneNumber]);

    const [otpSent, setOtpSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [resendCountdown, setResendCountdown] = useState(0);
    const [selectedCountryCode, setSelectedCountryCode] = useState(() => {
        if (prefill) return prefill.countryCode;
        const country = getCookie(COOKIE_NAMES.UserCountry)?.toString().toUpperCase() || '';
        return COUNTRY_DIAL_CODES.some(c => c.code === country) ? country : '';
    });
    const [phoneLengthError, setPhoneLengthError] = useState('');
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const selectedCountry = useMemo(() =>
        COUNTRY_DIAL_CODES.find(c => c.code === selectedCountryCode),
    [selectedCountryCode]);

    const schema = useMemo(() => yup.object({
        phoneNumber: yup.string()
            .required(t('phoneRequired')),
        otpCode: yup.string()
            .when('$otpSent', {
                is: true,
                then: (s) => s.required(t('otpRequired')).matches(/^\d{6}$/, t('otpInvalid')),
                otherwise: (s) => s.optional(),
            }),
    }), [t]);

    const {control, handleSubmit, watch, getValues, trigger, setValue, formState: {errors}} = useForm<PhoneOtpForm>({
        defaultValues: {phoneNumber: prefill?.localNumber || '', otpCode: ''},
        resolver: yupResolver(schema) as Resolver<PhoneOtpForm>,
        context: {otpSent},
    });

    const phoneNumber = watch('phoneNumber');

    const fullPhoneNumber = useMemo(() => {
        if (!selectedCountry || !phoneNumber?.trim()) return '';
        return selectedCountry.dialCode + phoneNumber.trim();
    }, [selectedCountry, phoneNumber]);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const startCountdown = useCallback(() => {
        setResendCountdown(60);
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setResendCountdown(prev => {
                if (prev <= 1) {
                    if (timerRef.current) clearInterval(timerRef.current);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, []);

    const claimBonus = props.claimBonus !== false;

    const onSendOtp = useCallback(async () => {
        const valid = await trigger('phoneNumber');
        if (!valid) return;
        if (selectedCountry) {
            const digits = getValues('phoneNumber').replace(/\D/g, '');
            if (digits.length !== selectedCountry.phoneLength) {
                setPhoneLengthError(t('phoneLengthInvalid', {length: selectedCountry.phoneLength}));
                return;
            }
        }
        setPhoneLengthError('');
        setError('');
        setIsLoading(true);
        try {
            const res = claimBonus
                ? await campaignClaimService.sendPhoneOtp(props.promoCode!, fullPhoneNumber)
                : await campaignClaimService.sendPhoneVerificationOtp(fullPhoneNumber);
            if (res.ok) {
                setOtpSent(true);
                startCountdown();
            } else {
                setError(res.message || t('sendFailed'));
            }
        } catch {
            setError(t('sendFailed'));
        }
        setIsLoading(false);
    }, [claimBonus, props.promoCode, fullPhoneNumber, startCountdown, t]);

    const onResend = useCallback(async () => {
        if (resendCountdown > 0) return;
        await onSendOtp();
    }, [resendCountdown, onSendOtp]);

    const onChangeNumber = useCallback(() => {
        setOtpSent(false);
        setError('');
        setPhoneLengthError('');
        setValue('otpCode', '');
        setSelectedCountryCode('');
        setResendCountdown(0);
        if (timerRef.current) clearInterval(timerRef.current);
    }, [setValue]);

    const onVerify = useCallback(async (data: PhoneOtpForm) => {
        setError('');
        setIsLoading(true);
        try {
            const res = claimBonus
                ? await campaignClaimService.verifyPhoneOtp(props.promoCode!, fullPhoneNumber, data.otpCode)
                : await campaignClaimService.verifyPhone(fullPhoneNumber, data.otpCode);
            if (res.ok) {
                setSuccess(true);

                // Track telegram_connected if claiming bonus via phone verification
                if (claimBonus) {
                    gtag.capture('telegram_connected', {});
                    amp.capture('telegram_connected', {});
                }

                props.onSuccess?.();
            } else {
                setError(res.message || t('verifyFailed'));
            }
        } catch {
            setError(t('verifyFailed'));
        }
        setIsLoading(false);
    }, [claimBonus, props.promoCode, props.onSuccess, fullPhoneNumber, t]);

    const handleCountryChange = useCallback((keys: SharedSelection) => {
        const selectedKey = keys instanceof Set ? keys.values().next().value ?? "" : keys;
        setSelectedCountryCode(selectedKey.toString());
        setPhoneLengthError('');
    }, []);

    if (success) {
        return (
            <Dialog title={t('title')} className='!max-w-[340px]' id={props.id} isOpen={props.isOpen}>
                <div className='flex flex-col items-center gap-4'>
                    <div className='w-16 h-16 rounded-full bg-[#22C55E1A] flex items-center justify-center'>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                            <path d="M20 6L9 17l-5-5" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <span className='font-gilroy font-bold text-[20px] text-white'>{claimBonus ? t('rewardClaimed') : t('phoneVerified')}</span>
                    <p className='font-gilroy font-medium text-[14px] text-[#FFFFFF99] text-center'>
                        {claimBonus ? t('rewardClaimedDescription') : t('phoneVerifiedDescription')}
                    </p>
                    <Button
                        variant={ButtonVariantEnum.Primary}
                        size={ButtonSizeEnum.Large}
                        onClick={() => close(props.id)}
                        fullWidth
                    >
                        {t('done')}
                    </Button>
                </div>
            </Dialog>
        );
    }

    return (
        <Dialog
            title={t('title')}
            className='!max-w-[340px]'
            description={t('description')}
            id={props.id}
            isOpen={props.isOpen}
        >
            <form onSubmit={handleSubmit(onVerify)}>
                <div className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-3'>
                        <div>
                            <label className="font-gilroy text-white font-semibold text-[14px] leading-[20px] mb-2 block">
                                {t('phoneNumber')}
                            </label>
                            <div className={`flex items-center rounded-[8px] overflow-hidden border-1 transition-colors duration-200 ${
                                otpSent
                                    ? 'bg-elevation-dark border-transparent opacity-60'
                                    : 'bg-elevation-dark border-transparent'
                            }`}>
                                <Select
                                    aria-label="Country code"
                                    isVirtualized={false}
                                    isDisabled={otpSent}
                                    selectedKeys={selectedCountryCode ? [selectedCountryCode] : []}
                                    classNames={{
                                        base: 'w-[116px] min-w-[116px] flex-shrink-0',
                                        trigger: 'group min-h-[44px] h-[44px] !bg-transparent data-[hover=true]:!bg-transparent !rounded-none !border-0 !shadow-none pl-3 pr-1 gap-1',
                                        value: 'font-gilroy font-medium text-[14px] leading-[16px] !text-white',
                                        selectorIcon: 'w-6 h-6 relative right-0 text-white',
                                        listboxWrapper: 'max-h-[240px] overflow-auto p-0',
                                        listbox: 'p-2 bg-elevation [&_ul]:gap-0',
                                        popoverContent: 'p-0 bg-transparent mt-1 !rounded-[8px]',
                                        mainWrapper: 'gap-0',
                                    }}
                                    popoverProps={{
                                        offset: 4,
                                        classNames: {content: 'min-w-[280px]'},
                                        shouldCloseOnInteractOutside: () => false,
                                        shouldCloseOnScroll: false,
                                    }}
                                    renderValue={() => {
                                        if (!selectedCountry) return (
                                            <span className="font-gilroy font-medium text-[14px] text-[#FFFFFF4D]">
                                                Country
                                            </span>
                                        );
                                        return (
                                            <span className="font-gilroy font-medium text-[14px] leading-[16px] text-white flex items-center gap-1.5">
                                                <span className="text-[16px] leading-none">{selectedCountry.flag}</span>
                                                <span>{selectedCountry.dialCode}</span>
                                            </span>
                                        );
                                    }}
                                    onSelectionChange={handleCountryChange}
                                    selectionMode="single"
                                    selectorIcon={<SelectChevronIcon className="w-6 h-6 text-white"/>}
                                >
                                    {COUNTRY_DIAL_CODES.map((country) => (
                                        <SelectItem
                                            key={country.code}
                                            textValue={`${country.name} ${country.code} ${country.dialCode}`}
                                            hideSelectedIcon
                                            className="py-1 px-2 rounded-[4px] bg-transparent data-[hover=true]:bg-[#FFFFFF14] data-[selectable=true]:focus:bg-[#FFFFFF14]"
                                            classNames={{
                                                title: 'font-gilroy font-medium text-[14px] leading-[18px] text-white flex items-center gap-2',
                                            }}
                                        >
                                            <span className="text-[16px] leading-none flex-shrink-0">{country.flag}</span>
                                            <span className="min-w-[38px] flex-shrink-0">{country.dialCode}</span>
                                            <span className="text-[12px] text-[#FFFFFF66] truncate">{country.name}</span>
                                        </SelectItem>
                                    ))}
                                </Select>

                                <div className="w-px self-stretch my-2.5 bg-[#FFFFFF15] flex-shrink-0"/>

                                <Controller
                                    name="phoneNumber"
                                    control={control}
                                    render={({field}) => (
                                        <input
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e);
                                                if (phoneLengthError) setPhoneLengthError('');
                                            }}
                                            type="tel"
                                            disabled={otpSent}
                                            placeholder={t('phonePlaceholder')}
                                            className="flex-1 min-w-0 h-[44px] bg-transparent border-0 outline-none font-gilroy font-medium text-[14px] text-white placeholder:text-[#FFFFFF4D] px-3 disabled:cursor-not-allowed"
                                        />
                                    )}
                                />
                            </div>
                            {(errors.phoneNumber || phoneLengthError) && (
                                <span className="text-red-500 text-[12px] mt-1 block">
                                    {errors.phoneNumber?.message || phoneLengthError}
                                </span>
                            )}
                        </div>

                        {!otpSent && (
                            <Button
                                variant={ButtonVariantEnum.Primary}
                                size={ButtonSizeEnum.Large}
                                onClick={onSendOtp}
                                isLoading={isLoading}
                                isDisabled={!selectedCountryCode || !phoneNumber?.trim()}
                                fullWidth
                            >
                                {t('sendCode')}
                            </Button>
                        )}
                        {otpSent && (
                            <>
                                <TextInput
                                    label={t('otpLabel')}
                                    placeholder={t('otpPlaceholder')}
                                    name='otpCode'
                                    control={control}
                                />
                                <div className='flex items-center justify-between'>
                                    <button
                                        type='button'
                                        onClick={onChangeNumber}
                                        className='font-gilroy font-semibold text-[13px] text-primary cursor-pointer'
                                    >
                                        {t('changeNumber')}
                                    </button>
                                    <button
                                        type='button'
                                        onClick={onResend}
                                        disabled={resendCountdown > 0}
                                        className={`font-gilroy font-semibold text-[13px] ${resendCountdown > 0 ? 'text-[#8A8A9A]' : 'text-primary cursor-pointer'}`}
                                    >
                                        {resendCountdown > 0 ? t('resendIn', {seconds: resendCountdown}) : t('resend')}
                                    </button>
                                </div>
                                <Button
                                    variant={ButtonVariantEnum.Primary}
                                    size={ButtonSizeEnum.Large}
                                    type='submit'
                                    isLoading={isLoading}
                                    fullWidth
                                >
                                    {claimBonus ? t('verifyAndClaim') : t('verify')}
                                </Button>
                            </>
                        )}
                    </div>
                    {error && (
                        <div className='p-3 rounded-[8px] bg-[#FF44441A] border border-[#FF4444]'>
                            <span className='font-gilroy font-medium text-[13px] text-[#FF4444]'>{error}</span>
                        </div>
                    )}
                </div>
            </form>
        </Dialog>
    );
}

export default ClaimBonusByPhoneOtpDialog;
