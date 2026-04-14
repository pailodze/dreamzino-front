import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { ITelegramAuthResponse } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/telegram-auth-response.interface";

export type OAuthPayloadMap = {
  [OAuthEnum.Telegram]: ITelegramAuthResponse;
  [OAuthEnum.Google]: { token: string };
};
