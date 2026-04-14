import { IOAuthItem } from "@/features/auth/components/base-auth-dialog/OAuthProvidersList/types/interfaces/oauth-item";
import TelegramIcon from "@/components/ui/icons/TelegramIcon";
import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";
import GoogleIcon from "@/components/ui/icons/GoogleIcon";

export const OAUTH_ITEMS_CONSTANT: IOAuthItem[] = [
  {
    icon: <TelegramIcon />,
    type: OAuthEnum.Telegram,
  },
  {
    icon: <GoogleIcon />,
    type: OAuthEnum.Google,
  },
];
