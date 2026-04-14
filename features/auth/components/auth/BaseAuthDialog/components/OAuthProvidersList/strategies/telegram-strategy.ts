import { OAUTH_SCRIPT_MAP } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/constants/oauth-script-map/oauth-script-map";
import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { TelegramWindowType } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/telegram-window.type";
import { TELEGRAM_CONFIG } from "@/config";
import { ITelegramAuthResponse } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";

export const telegramStrategy = () => {
  return new Promise((resolve, reject) => {
    const existingScript = document.getElementById(OAuthEnum.Telegram);

    if (existingScript) {
      initTelegramAuth(resolve, reject);
      return;
    }

    const script = document.createElement("script");
    script.id = String(OAuthEnum.Telegram);
    script.src = OAUTH_SCRIPT_MAP[OAuthEnum.Telegram];
    document.head.appendChild(script);
    script.onload = (): void => {
      initTelegramAuth(resolve, reject);
    };
  });
};

const initTelegramAuth = (
  resolve: (data: ITelegramAuthResponse) => void,
  reject: (reason?: string) => void,
) => {
  try {
    (window as unknown as TelegramWindowType).Telegram.Login.auth(
      {
        bot_id: TELEGRAM_CONFIG.bot_id,
        request_access: true,
      },
      (data: ITelegramAuthResponse) => {
        if (!data) {
          throw new Error("Telegram Auth Failed");
        }

        if (data) {
          resolve(data);
        }
      },
    );
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
  } catch (e: never) {
    reject(e);
  }
};
