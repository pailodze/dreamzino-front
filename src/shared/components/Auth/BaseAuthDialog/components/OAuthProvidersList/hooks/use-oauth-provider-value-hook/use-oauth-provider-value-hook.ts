"use client";
import {
    createContext,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import {OAuthEnum} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import {
    telegramStrategy
} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/strategies/telegram-strategy";
import {
    OAuthPayloadMap
} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/oauth-payload-map.type";
import {socialLogin} from "@/shared/actions/auth.actions";
import {
    ITelegramAuthResponse
} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {
    googleStrategy
} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/strategies/google-strategy";
import {
    IGoogleAuthResponse
} from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/google-auth-response.interface";
import {addToast} from "@heroui/toast";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import { useAffiliateData } from "@/shared/hooks/use-affiliate-data/use-affiliate-data.hook";

const dialogsToCloseWhenSuccessLogin = [
    DialogsEnum.AuthDialog,
];

export const useOauthProviderValue = () => {
    const {close, open} = useDialog();
    const { getInviteCode, clearInviteCode } = useAffiliateData();
    const [strategiesMap, setStrategiesMap] =
        useState<Record<OAuthEnum, () => Promise<unknown>>>();

    const getStrategy = useCallback(
        (type: OAuthEnum) => {
            if (!strategiesMap) return;
            return strategiesMap[type];
        },
        [strategiesMap],
    );

    const handleSuccess = useCallback(
        async <T extends OAuthEnum>(payload: OAuthPayloadMap[T], provider: T) => {
            const inviteCode = getInviteCode() as string | undefined;
            const res = await socialLogin(payload, provider, inviteCode);
            const method = provider === OAuthEnum.Google ? 'google' : 'telegram';

            if (res?.message) {
                addToast({
                    title: 'Authorization Failed',
                    description: res?.message,
                    color: "danger",
                })
            }

            if (!res.ok) {
                return;
            }

            if (inviteCode) {
                clearInviteCode();
            }

            // Identify user FIRST in all trackers
            if (res.data?.userId) {
                const userId = String(res.data.userId);
                gtag.identify(userId);
                await amp.identify(userId, {});
            }

            // Track login or registration based on whether user is new
            if (res.data.isNewUser) {
                const eventData = {
                    method,
                    has_referral_code: false,
                };
                gtag.capture('registration_completed', eventData);
                await amp.capture('registration_completed', eventData);
            } else {
                const eventData = {
                    method,
                    used_2fa: false,
                };
                gtag.capture('login', eventData);
                await amp.capture('login', eventData);
            }

            dialogsToCloseWhenSuccessLogin.map((dialogType) =>
                close(dialogType, false),
            );

        },
        [close, open, getInviteCode, clearInviteCode],
    );

    useEffect(() => {
        setStrategiesMap({
            [OAuthEnum.Telegram]: async () => {
                return telegramStrategy().then((res) => {
                    return handleSuccess(
                        res as ITelegramAuthResponse,
                        OAuthEnum.Telegram,
                    );
                });
            },
            [OAuthEnum.Google]: async () => {
                return googleStrategy().then((res) =>
                    handleSuccess(
                        {token: (res as IGoogleAuthResponse).credential},
                        OAuthEnum.Google,
                    ),
                );
            },
        });
    }, [handleSuccess]);

    const cleanUpOAuthScripts = useCallback(() => {
        for (const key in OAuthEnum) {
            if (!isNaN(Number(key))) {
                const element = document.getElementById(key);
                if (!element) {
                    continue;
                }
                element.parentNode?.removeChild(element);
            }
        }
    }, []);

    useEffect(() => {
        return () => {
            cleanUpOAuthScripts();
        };
    }, [cleanUpOAuthScripts]);

    return useMemo(() => ({getStrategy}), [getStrategy]);
};

export const OAuthContext = createContext<
    ReturnType<typeof useOauthProviderValue> | undefined
>(undefined);
