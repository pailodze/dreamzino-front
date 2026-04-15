import { IOAuthItem } from "@/features/auth/types/base-auth-dialog/oauth-item";
import TelegramIcon from "@/components/ui/icons/TelegramIcon";
import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";
import GoogleIcon from "@/components/ui/icons/GoogleIcon";

export const OAUTH_ITEMS: IOAuthItem[] = [
  {
    icon: <TelegramIcon />,
    type: OAuthEnum.Telegram,
  },
  {
    icon: <GoogleIcon />,
    type: OAuthEnum.Google,
  },
];
