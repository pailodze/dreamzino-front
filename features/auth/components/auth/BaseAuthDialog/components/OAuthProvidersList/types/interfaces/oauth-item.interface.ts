import { OAuthEnum } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import { ReactNode } from "react";

export interface IOAuthItem {
  type: OAuthEnum;
  icon: ReactNode;
}
