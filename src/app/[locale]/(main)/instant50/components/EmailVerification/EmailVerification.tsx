'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import Button from '@/shared/components/Button/Button';
import { ButtonVariantEnum } from '@/shared/components/Button/types/enums/button-variant.enum';
import { ButtonSizeEnum } from '@/shared/components/Button/types/enums/button-size.enum';
import { useDialog } from '@/shared/hooks/use-dialog/use-dialog.hook';
import { DialogsEnum } from '@/shared/utils/dialog-manager/types/enums/dialogs-enum';

type FormValues = { email: string };
type EligibilityStatus = 'not-eligible' | 'error' | null;

// TODO: replace with baseFetch('instant50/check-eligibility', { method: 'POST', body: JSON.stringify({ email }) })
// TEST: use "no@test.com" → not-eligible | "err@test.com" → error | anything else → eligible
const checkEligibility = async (email: string): Promise<{ eligible: boolean }> => {
    await new Promise((res) => setTimeout(res, 1200));
    if (email.startsWith('err')) throw new Error('Server error');
    return { eligible: !email.startsWith('no') };
};

const STATUS_META = {
    'not-eligible': { color: '#F85F5D', label: 'notEligible' },
    error:          { color: '#FFFFFF66', label: 'error'      },
} as const;

const EmailVerification = () => {
    const t = useTranslations('instant50');
    const [status, setStatus] = useState<EligibilityStatus>(null);
    const { open } = useDialog();

    const { register, handleSubmit, formState: { errors, isSubmitting, isValid } } =
        useForm<FormValues>({ mode: 'onChange' });

    const onSubmit = async (data: FormValues) => {
        setStatus(null);
        try {
            const result = await checkEligibility(data.email);
            if (result.eligible) {
                open(DialogsEnum.Instant50EligibleDialog, {});
            } else {
                setStatus('not-eligible');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section
            id="email-verify"
            className="bg-elevation rounded-[20px] p-6 md:p-8 border border-white/[0.06]"
        >
            <div className="flex flex-col md:flex-row md:items-start gap-5 md:gap-8">

                {/* ── Left: headline ── */}
                <div className="flex flex-col items-center md:items-start gap-3 shrink-0">
                    <h2 className="font-gilroy font-bold text-[26px] md:text-[30px] leading-tight text-white whitespace-nowrap text-center md:text-left">
                        {t('emailVerification.title')}
                    </h2>
                    <p className="font-gilroy text-[14px] text-text-secondary leading-relaxed max-w-[280px] text-center md:text-left">
                        {t('emailVerification.subtitle')}
                    </p>
                </div>

                {/* ── Right: input + button ── */}
                <div className="flex flex-col gap-4 flex-1 min-w-0">
                    <form onSubmit={handleSubmit(onSubmit)} className="w-full" noValidate>
                        <div className="flex flex-col sm:flex-row gap-3 w-full">
                            <div className="flex flex-col gap-1.5 flex-1">
                                <input
                                    id="instant50-email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder={t('emailVerification.emailPlaceholder')}
                                    {...register('email', {
                                        required: t('emailVerification.emailRequired'),
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: t('emailVerification.emailInvalid'),
                                        },
                                    })}
                                    className={[
                                        'w-full bg-elevation-dark rounded-[8px] h-12 min-h-[48px] px-4',
                                        'font-gilroy text-[14px] text-white placeholder:text-[#FFFFFF25]',
                                        'border outline-none transition-colors duration-150',
                                        errors.email
                                            ? 'border-error'
                                            : 'border-white/[0.07] hover:border-white/15 focus:border-white/25',
                                    ].join(' ')}
                                />
                                {errors.email && (
                                    <span className="flex items-center gap-1.5 font-gilroy text-[12px] text-error">
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                                        </svg>
                                        {errors.email.message}
                                    </span>
                                )}
                            </div>

                            <Button
                                variant={ButtonVariantEnum.Primary}
                                size={ButtonSizeEnum.Large}
                                type="submit"
                                isLoading={isSubmitting}
                                isDisabled={!isValid || isSubmitting}
                                className="shrink-0"
                            >
                                {t('emailVerification.submitButton')}
                            </Button>
                        </div>
                    </form>

                    {/* Inline status result (not-eligible / error only) */}
                    {status && (() => {
                        const meta = STATUS_META[status];
                        const titleKey = status === 'not-eligible' ? 'notEligibleTitle' : 'errorTitle';
                        return (
                            <div className="flex items-start gap-3 pt-1">
                                <span
                                    className="mt-[3px] w-1.5 h-1.5 rounded-full shrink-0"
                                    style={{ background: meta.color }}
                                />
                                <div className="flex flex-col gap-0.5">
                                    <span
                                        className="font-gilroy font-semibold text-[14px]"
                                        style={{ color: meta.color }}
                                    >
                                        {t(`emailVerification.${titleKey}`)}
                                    </span>
                                    <span className="font-gilroy text-[13px] text-[#FFFFFFAA] leading-relaxed">
                                        {t(`emailVerification.${meta.label}`)}
                                        <button
                                            onClick={() => setStatus(null)}
                                            className="ml-2 underline underline-offset-2 hover:text-white transition-colors"
                                        >
                                            {status === 'error' ? 'Try again' : 'Try your meta email.'}
                                        </button>
                                    </span>
                                </div>
                            </div>
                        );
                    })()}
                </div>
            </div>
        </section>
    );
};

export default EmailVerification;
