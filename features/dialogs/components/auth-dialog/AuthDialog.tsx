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
import WelcomeBonusStep from "./WelcomeBonusStep";
import {useAuth} from "@/features/dialogs/hooks/auth-dialog/use-auth";
import {IAuthForm} from "@/features/dialogs/types/auth-dialog/auth-form";
import {AuthActionType} from "@/features/dialogs/types/auth-dialog/auth-action";
import {DialogsEnum} from "@/types/dialogs";
import {useTranslations} from "next-intl";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import { baseFetch } from "@/lib/base-fetch";
import type { IRegistrationSettings } from "@/types/registration-settings";

interface Props extends IDialogProps {
    authType: AuthActionType;
    registrationSource?: string;
}

const AuthDialog: FC<Props> = (props) => {
    const [selectedTab, setSelectedTab] = useState<AuthActionType>(props.authType ?? "sign-in");
    const [registrationStep, setRegistrationStep] = useState(selectedTab === "sign-up" ? 0 : 1);
    const [extendedRegistration, setExtendedRegistration] = useState(false);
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
        reset({ email: '', password: '' });
        setErrorMessage('');
        resetTotpChallenge();
        setRegistrationStep(selectedTab === "sign-up" ? 0 : 1);
    }, [selectedTab, reset, setErrorMessage, resetTotpChallenge]);

    const handleFormSubmit = handleSubmit(async (data: IAuthForm) => {
        if (isSignUp && registrationStep === 1) {
            setRegistrationStep(2);
            return;
        }
        const result = await onSubmit(data);
        if (result.success) {
            close(props.id);
            const redirectTo = (result.data as { redirectTo?: string } | undefined)?.redirectTo;
            if (redirectTo) {
                router.push(redirectTo);
            }
        }
    });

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

    const dialogTitle = isWelcomeBonusStep
        ? "Choose Your Welcome Bonus"
        : isSignUp
            ? (isRegistrationStep2 ? "Registration 2/2" : "Registration 1/2")
            : t('signIn');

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
        >
            {/* Switch text */}
            <div className="-mt-3">{switchText}</div>

            {isTotpChallenge ? (
                <TotpForm
                    onSubmit={handleTotpSubmit}
                    isLoading={isLoading}
                    errorMessage={errorMessage}
                />
            ) : isWelcomeBonusStep ? (
                <WelcomeBonusStep
                    onNext={() => setRegistrationStep(1)}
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
                                trigger={trigger}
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
