'use client'
import {IDialogProps} from "@/types/dialog-props";
import {FC, useState, useEffect, useRef} from "react";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {useRouter} from "@/i18n/navigation";
import Dialog from "../Dialog";
import AuthForm from "./AuthForm";
import RegistrationStep2 from "./RegistrationStep2";
import TotpForm from "./TotpForm";
import SmsPasscodeForm from "./SmsPasscodeForm";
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
import { userService } from "@/features/profile/services/user";
import type { IRegistrationSettings } from "@/types/registration-settings";
import { loadRegistrationDraft, saveRegistrationDraft, clearRegistrationDraft } from "@/features/dialogs/lib/registration-draft";
import ChevronLeftIcon from "@/components/ui/icons/ChevronLeftIcon";
import ChevronSmallDownIcon from "@/components/ui/icons/ChevronSmallDownIcon";
import CheckCircleIcon from "@/components/ui/icons/CheckCircleIcon";
import CloseIcon from "@/components/ui/icons/CloseIcon";
import { BONUS_OFFER } from "@/features/dialogs/constants/auth-dialog/bonuses";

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
    const [isSmsChallenge, setIsSmsChallenge] = useState(false);
    const [smsLoading, setSmsLoading] = useState(false);
    const [smsError, setSmsError] = useState<string>("");
    const hasTrackedRegistrationStarted = useRef(false);
    const {
        control,
        handleSubmit,
        onSubmit,
        isLoading,
        isValid,
        reset,
        getValues,
        setError,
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
            reset(draft.values);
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
            const res = await userService.validateRegistration({ email: data.email });
            if (!res.ok) {
                setError("email", { message: res.message || t('emailAlreadyInUse') });
                return;
            }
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
        saveRegistrationDraft({
            values: getValues(),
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

    const dialogTitle = (() => {
        if (showLeaveConfirm) return "Are you sure you want to leave?";
        if (isSmsChallenge) return "Enter Passcode";
        if (isWelcomeBonusStep) return "Choose Your Welcome Bonus";
        if (!isSignUp) return t('signIn');
        if (isRegistrationStep2) return resumedFromDraft ? "Finish Registering to Continue" : "Registration 2/2";
        return "Registration 1/2";
    })();

    const handleSmsSubmit = async (code: string) => {
        setSmsLoading(true);
        setSmsError("");
        try {
            await new Promise((resolve) => setTimeout(resolve, 400));
            if (code.length !== 6) {
                setSmsError("Invalid code. Please try again.");
                return;
            }
            close(props.id);
        } finally {
            setSmsLoading(false);
        }
    };

    const handleSmsLogin = () => {
        setIsSmsChallenge(true);
        setSmsError("");
    };

    const handleSmsBack = () => {
        setIsSmsChallenge(false);
        setSmsError("");
    };

    const handleHeaderClose = () => {
        const skipConfirm = isWelcomeBonusStep && selectedBonus === "none";
        if (isSignUp && !showLeaveConfirm && !skipConfirm) {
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
            className="max-w-[584px] md:!rounded-[26px] max-md:!m-0 max-md:!w-full max-md:!max-w-full max-md:!rounded-b-none max-md:!rounded-t-[32px]"
            classNames={{ wrapper: "max-md:!items-end" }}
            bodyClassName={`md:!gap-8 max-md:!gap-12 max-md:!px-3 max-md:!pt-4 ${isRegistrationStep2 ? "max-md:!pb-8" : "max-md:!pb-12"}`}
            title={dialogTitle}
            isOpen={props.isOpen}
            id={props.id}
            placement="center"
            shouldRenderHeader={!isSignUp && !isSmsChallenge}
            isDismissable={!isSignUp && !isSmsChallenge}
            isKeyboardDismissDisabled={isSignUp || isSmsChallenge}
            scrollBehavior="inside"
        >
            {(isSignUp || isSmsChallenge) && (
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            {(showBackButton || isSmsChallenge) && (
                                <button
                                    type="button"
                                    onClick={isSmsChallenge ? handleSmsBack : handleBack}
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
                            aria-label="Close"
                            className="w-[30px] h-[30px] rounded-full border border-secondary-divider flex items-center justify-center cursor-pointer text-secondary-icon"
                        >
                            <CloseIcon className="w-[10px] h-[10px]"/>
                        </button>
                    </div>
                </div>
            )}

            {/* Switch text (sign-up / bonus only — sign-in renders it below the button) */}
            {!showLeaveConfirm && (isSignUp || isWelcomeBonusStep) && (
                <div className="-mt-3">{switchText}</div>
            )}

            {showLeaveConfirm ? (
                <LeaveConfirmStep
                    bonus={selectedBonus}
                    onContinue={() => setShowLeaveConfirm(false)}
                    onSaveAndFinish={handleSaveAndFinish}
                />
            ) : isSmsChallenge ? (
                <SmsPasscodeForm
                    onSubmit={handleSmsSubmit}
                    isLoading={smsLoading}
                    errorMessage={smsError}
                />
            ) : isTotpChallenge ? (
                <TotpForm
                    onSubmit={handleTotpSubmit}
                    isLoading={isLoading}
                    errorMessage={errorMessage}
                />
            ) : isWelcomeBonusStep ? (
                <WelcomeBonusStep
                    value={selectedBonus}
                    onValueChange={setSelectedBonus}
                    onNext={(bonus) => {
                        setSelectedBonus(bonus);
                        setRegistrationStep(1);
                    }}
                />
            ) : (
                <div className="flex flex-col gap-4">
                    {/* Bonus summary pill (sign-up only) */}
                    {isSignUp && BONUS_OFFER[selectedBonus] && (
                        <button
                            onClick={() => setRegistrationStep(0)}
                            className="flex items-center justify-between w-full h-[42px] px-4 rounded-xl bg-card-mid border border-primary"
                        >
                            <div className="flex items-center gap-2">
                                <CheckCircleIcon className="text-primary w-[18px] h-[18px]"/>
                                <span className="font-montserrat font-semibold text-[12.8px] text-white">{BONUS_OFFER[selectedBonus]}</span>
                            </div>
                            <ChevronSmallDownIcon className="text-secondary-icon"/>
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
                                selectedTab={selectedTab}
                                isLoading={isLoading}
                                isFormValid={isValid}
                                buttonText={isSignUp ? "Next" : t('signIn')}
                                errorMessage={errorMessage}
                                onForgotPassword={selectedTab === "sign-in" ? handleForgotPassword : undefined}
                                onSwitchToSignUp={selectedTab === "sign-in" ? switchToSignUp : undefined}
                                onSmsLogin={selectedTab === "sign-in" ? handleSmsLogin : undefined}
                            />
                        )}
                    </form>
                </div>
            )}
        </Dialog>
    );
};

export default AuthDialog;
