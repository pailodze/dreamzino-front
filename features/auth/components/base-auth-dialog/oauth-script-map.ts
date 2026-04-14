import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";

export const OAUTH_SCRIPT_MAP: { [key in Partial<OAuthEnum>]: string } = {
  [OAuthEnum.Telegram]: "https://telegram.org/js/telegram-widget.js",
  [OAuthEnum.Google]: "https://accounts.google.com/gsi/client",
};
