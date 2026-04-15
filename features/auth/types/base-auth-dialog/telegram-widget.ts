import { ITelegramAuthOptions } from "@/features/auth/types/base-auth-dialog/telegram-auth-options";
import { ITelegramAuthResponse } from "@/features/auth/types/base-auth-dialog/telegram-auth-response";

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
