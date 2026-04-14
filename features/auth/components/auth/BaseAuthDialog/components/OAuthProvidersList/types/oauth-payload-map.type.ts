import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { ITelegramAuthResponse } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";

export type OAuthPayloadMap = {
  [OAuthEnum.Telegram]: ITelegramAuthResponse;
  [OAuthEnum.Google]: { token: string };
};
