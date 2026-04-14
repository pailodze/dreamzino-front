import { ITelegramAuthOptions } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-options.interface";
import { ITelegramAuthResponse } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";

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
