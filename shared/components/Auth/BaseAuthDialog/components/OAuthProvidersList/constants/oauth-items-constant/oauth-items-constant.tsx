import { IOAuthItem } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/types/interfaces/oauth-item.interface";
import TelegramIcon from "@/shared/components/Icons/TelegramIcon";
import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import GoogleIcon from "@/shared/components/Icons/GoogleIcon";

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
