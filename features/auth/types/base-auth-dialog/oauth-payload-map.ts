import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";
import { ITelegramAuthResponse } from "@/features/auth/components/base-auth-dialog/OAuthProvidersList/types/interfaces/telegram-auth-response";

export type OAuthPayloadMap = {
  [OAuthEnum.Telegram]: ITelegramAuthResponse;
  [OAuthEnum.Google]: { token: string };
};
