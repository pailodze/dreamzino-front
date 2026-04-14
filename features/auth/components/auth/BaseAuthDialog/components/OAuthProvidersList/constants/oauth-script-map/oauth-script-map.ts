import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";

export const OAUTH_SCRIPT_MAP: { [key in Partial<OAuthEnum>]: string } = {
  [OAuthEnum.Telegram]: "https://telegram.org/js/telegram-widget.js",
  [OAuthEnum.Google]: "https://accounts.google.com/gsi/client",
};
