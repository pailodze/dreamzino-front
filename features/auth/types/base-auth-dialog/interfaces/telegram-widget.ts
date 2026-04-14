import { ITelegramAuthOptions } from "@/features/auth/components/base-auth-dialog/OAuthProvidersList/types/interfaces/telegram-auth-options";
import { ITelegramAuthResponse } from "@/features/auth/components/base-auth-dialog/OAuthProvidersList/types/interfaces/telegram-auth-response";

export interface ITelegramWidget {
  Telegram: {
    Login: {
      auth: (
        options: ITelegramAuthOptions,
        success: (data: ITelegramAuthResponse) => void,
      ) => void;
    };
  };
}
