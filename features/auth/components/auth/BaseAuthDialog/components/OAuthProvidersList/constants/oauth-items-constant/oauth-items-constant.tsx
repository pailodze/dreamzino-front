import { IOAuthItem } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/oauth-item.interface";
import TelegramIcon from "@/components/ui/icons/TelegramIcon";
import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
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
