'use client'
import {useCallback, useState} from "react";
import { useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signIn, signUp } from "@/features/auth/actions";
import { IAuthForm } from "@/features/dialogs/types/auth-dialog/auth-form";
import { authSchema, signUpStep1Schema, signUpStep2Schema } from "@/features/dialogs/schemas/auth-dialog/auth";
import { AuthActionType } from "@/features/dialogs/types/auth-dialog/auth-action";
import { useWebsocket } from "@/hooks/use-websocket";
import { getCookie } from "cookies-next/client";
import { COOKIE_NAMES } from "@/config";
import { getCookieName } from "@/lib/get-cookie-name";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import { useAffiliateData } from "@/features/affiliate/hooks/use-affiliate-data";
import { useFingerprint } from "@/features/auth/hooks/use-fingerprint";
import { userService } from "@/features/profile/services/user";
import { useTranslations } from "next-intl";
import { COUNTRY_DIAL_CODES } from "@/lib/country-dial-codes";

interface StoredCredentials {
    email: string;
    password: string;
}

export const useAuth = (
    authType: AuthActionType,
    registrationSource?: string,
    extendedRegistration = false,
    registrationStep: number = 1,
) => {
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [isTotpChallenge, setIsTotpChallenge] = useState(false);
    const [storedCredentials, setStoredCredentials] = useState<StoredCredentials | null>(null);
    const { authenticate } = useWebsocket();
    const { getUtmData, clearUtmData, getReferralCode, getPromoCode, getInviteCode, clearInviteCode, getCxd, getCellxpertAffId } = useAffiliateData();
    const { getVisitorId } = useFingerprint();
    const tAuth = useTranslations('auth');

    const resolveSchema = () => {
        if (authType !== "sign-up") return authSchema;
        return registrationStep >= 2 ? signUpStep2Schema : signUpStep1Schema;
    };

    const resolver = yupResolver(resolveSchema()) as unknown as Resolver<IAuthForm, unknown, IAuthForm>;
    const { control, handleSubmit, reset, setError, setValue, trigger, getValues, formState: { isValid } } = useForm<IAuthForm, unknown, IAuthForm>({
        resolver,
        defaultValues: { termsAccepted: false, rememberMe: false, phoneCountryCode: "" },
        mode: "onChange",
    });

    const authenticateWebSocket = useCallback(() => {
        const token = getCookie(getCookieName(COOKIE_NAMES.AccessToken));
        if (token) {
            authenticate(token);
        }
    }, [authenticate]);

    const onSubmit = async (data: IAuthForm) => {
        setIsLoading(true);
        setErrorMessage("");

        try {
            let res;

            if (authType === "sign-in") {
                const visitorId = await getVisitorId();
                const gaClientId = gtag.getClientId();
                res = await signIn({
                    username: data.email,
                    password: data.password,
                    rememberMe: !!data.rememberMe,
                    ...(visitorId ? { visitorId } : {}),
                    ...(gaClientId ? { gaClientId } : {}),
                });
            } else {
                const visitorId = await getVisitorId();
                const utmData = getUtmData();
                const referralCode = getReferralCode();
                const promoCode = getPromoCode();
                const inviteCode = getInviteCode();
                const fullPhone = data.phone
                    ? `${data.phoneCountryCode ? (COUNTRY_DIAL_CODES.find(c => c.code === data.phoneCountryCode)?.dialCode ?? "") : ""}${data.phone}`
                    : undefined;
                const gaClientId = gtag.getClientId();
                const cxd = getCxd();
                const cellxpertAffId = getCellxpertAffId();
                res = await signUp({
                    email: data.email,
                    password: data.password,
                    nickname: data.nickname,
                    ...utmData,
                    ...(gaClientId ? { gaClientId } : {}),
                    ...(referralCode ? { referralCode } : {}),
                    ...(promoCode ? { campaignToken: promoCode } : {}),
                    ...(inviteCode ? { inviteCode } : {}),
                    ...(registrationSource ? { registrationSource } : {}),
                    ...(visitorId ? { visitorId } : {}),
                    ...(data.firstName ? { firstName: data.firstName } : {}),
                    ...(data.lastName ? { lastName: data.lastName } : {}),
                    ...(fullPhone ? { phone: fullPhone } : {}),
                    ...(data.dateOfBirth ? { dateOfBirth: data.dateOfBirth } : {}),
                    ...(data.address ? { address: data.address } : {}),
                    ...(data.city ? { city: data.city } : {}),
                    ...(data.zipCode ? { zipCode: data.zipCode } : {}),
                    ...(data.gender ? { gender: data.gender } : {}),
                    ...(data.country ? { country: data.country } : {}),
                    ...(data.currencyId ? { preferredCurrencyId: data.currencyId } : {}),
                    ...(cxd ? { cxd } : {}),
                    ...(cellxpertAffId ? { cellxpertAffId } : {}),
                });
            }

            if (!res.ok) {
                if (res.errors) {
                    Object.entries(res.errors).forEach(([key, value]) => setError(key as keyof IAuthForm, { message: value[0] }))
                }

                if (res.message) {
                    const msg = res.message.startsWith("Multi-account detected")
                        ? tAuth('multiAccountDetected')
                        : res.message;
                    setErrorMessage(msg)
                }

                return { success: false };
            }

            if (authType === "sign-in" && res.data && 'totpChallenge' in res.data && res.data.totpChallenge) {
                setStoredCredentials({ email: data.email, password: data.password });
                setIsTotpChallenge(true);
                return { success: false, totpChallenge: true };
            }

            // Identify and track user after successful sign-in
            if (authType === "sign-in" && res.data && 'user' in res.data) {
                const userId = String(res.data.user.id);
                const userData = {
                    email: res.data.user.email,
                    username: res.data.user.username,
                    used_2fa: false,
                };

                // Identify user FIRST in all trackers
                gtag.identify(userId);
                await amp.identify(userId, userData);

                // THEN capture events
                gtag.capture("login", userData);
                await amp.capture("login", userData);
            }

            // Identify and track user after successful sign-up
            if (authType === "sign-up" && res.data && 'userId' in res.data) {
                const referralCode = getReferralCode();
                const userId = String(res.data.userId);
                const userData = {
                    email: data.email,
                    has_referral_code: !!referralCode,
                };

                // Identify user FIRST in all trackers
                gtag.identify(userId);
                await amp.identify(userId, userData);

                // THEN capture events
                gtag.capture("registration_completed", userData);
                await amp.capture("registration_completed", userData);

                clearUtmData();
            }

            // Send GA client_id to backend (fire and forget)
            const gaClientId = gtag.getClientId();
            if (gaClientId) {
                userService.updateGaClientId(gaClientId).catch(() => {});
            }

            if (authType === "sign-up" && getInviteCode()) {
                clearInviteCode();
            }

            authenticateWebSocket();
            return { success: true, data: res.data, };
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "An error occurred. Please try again.";
            setErrorMessage(errorMsg);
            return { success: false };
        } finally {
            setIsLoading(false);
        }
    };

    const onTotpSubmit = async (totpCode: string) => {
        if (!storedCredentials) {
            setErrorMessage("Session expired. Please try logging in again.");
            setIsTotpChallenge(false);
            return { success: false };
        }

        setIsLoading(true);
        setErrorMessage("");

        try {
            const visitorId = await getVisitorId();
            const gaClientId = gtag.getClientId();
            const res = await signIn({
                username: storedCredentials.email,
                password: storedCredentials.password,
                totpCode,
                ...(visitorId ? { visitorId } : {}),
                ...(gaClientId ? { gaClientId } : {}),
            });

            if (!res.ok) {
                if (res.message) {
                    setErrorMessage(res.message);
                }
                return { success: false };
            }

            // Identify and track user after successful TOTP auth
            if (res.data && 'user' in res.data) {
                const userId = String(res.data.user.id);
                const userData = {
                    email: res.data.user.email,
                    username: res.data.user.username,
                    used_2fa: true,
                };

                // Identify user FIRST in all trackers
                gtag.identify(userId);
                await amp.identify(userId, userData);

                // THEN capture events
                gtag.capture("login", userData);
                await amp.capture("login", userData);
            }

            if (gaClientId) {
                userService.updateGaClientId(gaClientId).catch(() => {});
            }

            setStoredCredentials(null);
            setIsTotpChallenge(false);
            authenticateWebSocket();
            return { success: true, data: res.data };
        } catch (err) {
            const errorMsg = err instanceof Error ? err.message : "An error occurred. Please try again.";
            setErrorMessage(errorMsg);
            return { success: false };
        } finally {
            setIsLoading(false);
        }
    };

    const resetTotpChallenge = useCallback(() => {
        setIsTotpChallenge(false);
        setStoredCredentials(null);
        setErrorMessage("");
    }, []);

    return {
        control,
        handleSubmit,
        onSubmit,
        isLoading,
        isValid,
        reset,
        setValue,
        setError,
        trigger,
        getValues,
        errorMessage,
        setErrorMessage,
        isTotpChallenge,
        onTotpSubmit,
        resetTotpChallenge,
    };
};