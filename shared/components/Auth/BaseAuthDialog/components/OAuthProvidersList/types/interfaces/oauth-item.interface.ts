import { OAuthEnum } from "@/shared/components/Auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { ReactNode } from "react";

export interface IOAuthItem {
  type: OAuthEnum;
  icon: ReactNode;
}
