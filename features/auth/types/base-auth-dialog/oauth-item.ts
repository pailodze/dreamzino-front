import { OAuthEnum } from "@/features/auth/enums/base-auth-dialog/oauth";
import { ReactNode } from "react";

export interface IOAuthItem {
  type: OAuthEnum;
  icon: ReactNode;
}
