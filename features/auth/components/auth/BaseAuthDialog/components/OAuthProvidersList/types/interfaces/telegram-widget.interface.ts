import { ITelegramAuthOptions } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-options.interface";
import { ITelegramAuthResponse } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";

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
