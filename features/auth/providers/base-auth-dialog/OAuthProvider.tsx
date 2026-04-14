"use client";

import { FC, PropsWithChildren } from "react";
import {
  OAuthContext,
  useOauthProviderValue,
} from "@/features/auth/components/base-auth-dialog/use-oauth-provider-value-hook";

const OAuthProvider: FC<PropsWithChildren> = (props) => {
  const value = useOauthProviderValue();

  return (
    <OAuthContext.Provider value={value}>
      {props.children}
    </OAuthContext.Provider>
  );
};

export default OAuthProvider;
