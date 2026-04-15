'use client'
import {IDialogProps} from "@/types/dialog-props";
import {FC, useState, useEffect, useRef} from "react";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {useRouter} from "@/i18n/navigation";
import Dialog from "../Dialog";
import AuthForm from "./AuthForm";
import RegistrationStep2 from "./RegistrationStep2";
import Divider from "./Divider";
import OAuthProviders from "./OAuthProviders";
import TotpForm from "./TotpForm";
import WelcomeBonusStep, { type BonusOption } from "./WelcomeBonusStep";
import LeaveConfirmStep from "./LeaveConfirmStep";
import {useAuth} from "@/features/dialogs/hooks/auth-dialog/use-auth";
import {IAuthForm} from "@/features/dialogs/types/auth-dialog/auth-form";
import {AuthActionType} from "@/features/dialogs/types/auth-dialog/auth-action";
import {DialogsEnum} from "@/types/dialogs";
import {useTranslations} from "next-intl";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import { baseFetch } from "@/lib/base-fetch";
import type { IRegistrationSettings } from "@/types/registration-settings";
import { loadRegistrationDraft, saveRegistrationDraft, clearRegistrationDraft } from "@/features/dialogs/lib/registration-draft";
import ChevronLeftIcon from "@/components/ui/icons/ChevronLeftIcon";

interface Props extends IDialogProps {
    authType: AuthActionType;
    registrationSource?: string;
}

const AuthDialog: FC<Props> = (props) => {
    const [selectedTab, setSelectedTab] = useState<AuthActionType>(props.authType ?? "sign-in");
    const [registrationStep, setRegistrationStep] = useState(selectedTab === "sign-up" ? 0 : 1);
    const [extendedRegistration, setExtendedRegistration] = useState(false);
    const [selectedBonus, setSelectedBonus] = useState<BonusOption>("casino");
    const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
    const [resumedFromDraft, setResumedFromDraft] = useState(false);
    const hasTrackedRegistrationStarted = useRef(false);
    const {
        control,
        handleSubmit,
        onSubmit,
        isLoading,
        isValid,
        reset,
        setValue,
        trigger,
        errorMessage,
        setErrorMessage,
        isTotpChallenge,
        onTotpSubmit,
        resetTotpChallenge,
    } = useAuth(selectedTab, props.registrationSource, extendedRegistration, registrationStep);
    const {close, open} = useDialog();
    const router = useRouter();
    const t = useTranslations('auth');

    useEffect(() => {
        baseFetch<IRegistrationSettings>("registration-settings")
            .then(res => {
                if (res.ok && res.data) {
                    setExtendedRegistration(res.data.extendedRegistration);
                }
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        if (selectedTab === 'sign-up' && !hasTrackedRegistrationStarted.current) {
            hasTrackedRegistrationStarted.current = true;
            gtag.capture('registration_started', { method: 'email' });
            amp.capture('registration_started', { method: 'email' });
        }
    }, [selectedTab]);

    useEffect(() => {
        if (!props.isOpen) {
            hasTrackedRegistrationStarted.current = false;
        }
    }, [props.isOpen]);

    const handleForgotPassword = () => {
        close(props.id);
        open(DialogsEnum.ForgotPasswordDialog, {});
    };

    useEffect(() => {
        const draft = selectedTab === "sign-up" ? loadRegistrationDraft() : null;
        if (draft) {
            reset({ ...draft.values, password: "" });
            setRegistrationStep(draft.step);
            setSelectedBonus(draft.bonus);
            setResumedFromDraft(true);
        } else {
            reset({ email: '', password: '' });
            setRegistrationStep(selectedTab === "sign-up" ? 0 : 1);
            setResumedFromDraft(false);
        }
        setErrorMessage('');
        resetTotpChallenge();
        setShowLeaveConfirm(false);
    }, [selectedTab, reset, setErrorMessage, resetTotpChallenge]);

    const handleFormSubmit = handleSubmit(async (data: IAuthForm) => {
        if (isSignUp && registrationStep === 1) {
            setRegistrationStep(2);
            return;
        }
        const result = await onSubmit(data);
        if (result.success) {
            clearRegistrationDraft();
            close(props.id);
            const redirectTo = (result.data as { redirectTo?: string } | undefined)?.redirectTo;
            if (redirectTo) {
                router.push(redirectTo);
            }
        }
    });

    const handleSaveAndFinish = () => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { password, ...persistable } = control._formValues as IAuthForm;
        saveRegistrationDraft({
            values: persistable,
            step: Math.max(registrationStep, 1),
            bonus: selectedBonus,
        });
        close(props.id);
    };

    const handleTotpSubmit = async (totpCode: string) => {
        const result = await onTotpSubmit(totpCode);
        if (result.success) {
            close(props.id);
        }
        return result;
    };

    const switchToLogin = () => setSelectedTab("sign-in");
    const switchToSignUp = () => setSelectedTab("sign-up");

    const isSignUp = selectedTab === "sign-up";
    const isWelcomeBonusStep = isSignUp && registrationStep === 0;
    const isRegistrationStep2 = isSignUp && registrationStep === 2;

    const dialogTitle = showLeaveConfirm
        ? "Are you sure you want to leave?"
        : isWelcomeBonusStep
            ? "Choose Your Welcome Bonus"
            : isSignUp
                ? (isRegistrationStep2
                    ? (resumedFromDraft ? "Finish Registering to Continue" : "Registration 2/2")
                    : "Registration 1/2")
                : t('signIn');

    const handleHeaderClose = () => {
        if (isSignUp && !showLeaveConfirm) {
            setShowLeaveConfirm(true);
            return;
        }
        close(props.id);
    };

    const showBackButton = isSignUp && !showLeaveConfirm && (registrationStep === 1 || registrationStep === 2);

    const isStepTitle = isSignUp && !showLeaveConfirm && (
        registrationStep === 1 || (registrationStep === 2 && !resumedFromDraft)
    );
    const titleNode = isStepTitle ? (
        <h2 className="font-alexandria font-semibold" style={{ display: "inline-flex", alignItems: "baseline" }}>
            <span style={{ fontSize: 18, lineHeight: "27px", color: "#FFFFFF" }}>
                {`Registration ${registrationStep}`}
            </span>
            <span style={{ fontSize: 17, lineHeight: 1, color: "rgba(255,255,255,0.5)", marginLeft: 1 }}>
                /2
            </span>
        </h2>
    ) : (
        <h2 className="font-alexandria font-semibold text-[18px] text-white">
            {dialogTitle}
        </h2>
    );

    const handleBack = () => {
        if (registrationStep === 2) setRegistrationStep(1);
        else if (registrationStep === 1) setRegistrationStep(0);
    };

    const switchText = isWelcomeBonusStep ? (
        <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
            Already have an account?{' '}
            <button onClick={switchToLogin} className="text-primary cursor-pointer">Log in</button>
        </span>
    ) : isSignUp ? (
        <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
            Already have an account?{' '}
            <button onClick={switchToLogin} className="text-primary cursor-pointer">Log in</button>
        </span>
    ) : (
        <span className="font-montserrat font-semibold text-[12.8px] text-secondary">
            Don&apos;t have an account?{' '}
            <button onClick={switchToSignUp} className="text-primary cursor-pointer">Sign up</button>
        </span>
    );

    return (
        <Dialog
            className="max-w-[584px]"
            title={dialogTitle}
            isOpen={props.isOpen}
            id={props.id}
            placement="center"
            shouldRenderHeader={!isSignUp}
            isDismissable={!isSignUp}
            isKeyboardDismissDisabled={isSignUp}
        >
            {isSignUp && (
                <div className="flex flex-col gap-2 -mt-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {showBackButton && (
                                <button
                                    type="button"
                                    onClick={handleBack}
                                    aria-label="Back"
                                    className="w-[29px] h-[29px] rounded-full flex items-center justify-center cursor-pointer flex-shrink-0"
                                >
                                    <ChevronLeftIcon width="8" height="14"/>
                                </button>
                            )}
                            {titleNode}
                        </div>
                        <button
                            onClick={handleHeaderClose}
                            className="w-[30px] h-[30px] rounded-full border border-secondary-divider flex items-center justify-center cursor-pointer"
                        >
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L9 9M9 1L1 9" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round"/>
                            </svg>
                        </button>
                    </div>
                </div>
            )}

            {/* Switch text */}
            {!showLeaveConfirm && <div className="-mt-3">{switchText}</div>}

            {showLeaveConfirm ? (
                <LeaveConfirmStep
                    bonus={selectedBonus}
                    onContinue={() => setShowLeaveConfirm(false)}
                    onSaveAndFinish={handleSaveAndFinish}
                />
            ) : isTotpChallenge ? (
                <TotpForm
                    onSubmit={handleTotpSubmit}
                    isLoading={isLoading}
                    errorMessage={errorMessage}
                />
            ) : isWelcomeBonusStep ? (
                <WelcomeBonusStep
                    onNext={(bonus) => {
                        setSelectedBonus(bonus);
                        setRegistrationStep(1);
                    }}
                    onSwitchToLogin={switchToLogin}
                />
            ) : (
                <div className="flex flex-col gap-4">
                    {/* Bonus summary pill (sign-up only) */}
                    {isSignUp && (
                        <button
                            onClick={() => setRegistrationStep(0)}
                            className="flex items-center justify-between w-full h-[42px] px-4 rounded-xl bg-card-mid border border-primary"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-[18px] h-[18px] rounded-full bg-primary flex items-center justify-center">
                                    <svg width="8" height="6" viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <span className="font-montserrat font-semibold text-[12.8px] text-white">100% up to $500 + 200 FS</span>
                            </div>
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="#C6D0FF" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    )}

                    <form onSubmit={handleFormSubmit}>
                        {isRegistrationStep2 ? (
                            <RegistrationStep2
                                control={control}
                                isLoading={isLoading}
                                isFormValid={isValid}
                                errorMessage={errorMessage}
                            />
                        ) : (
                            <AuthForm
                                control={control}
                                setValue={setValue}
                                trigger={trigger}
                                selectedTab={selectedTab}
                                isLoading={isLoading}
                                isFormValid={isValid}
                                buttonText={isSignUp ? "Next" : t('signIn')}
                                errorMessage={errorMessage}
                                onForgotPassword={selectedTab === "sign-in" ? handleForgotPassword : undefined}
                                extendedRegistration={extendedRegistration}
                                registrationStep={registrationStep}
                                onContinue={() => setRegistrationStep(2)}
                                onBack={() => setRegistrationStep(1)}
                            />
                        )}
                    </form>
                    {!isSignUp && (
                        <>
                            <Divider text={t('or')}/>
                            <OAuthProviders/>
                        </>
                    )}
                </div>
            )}
        </Dialog>
    );
};

export default AuthDialog;
