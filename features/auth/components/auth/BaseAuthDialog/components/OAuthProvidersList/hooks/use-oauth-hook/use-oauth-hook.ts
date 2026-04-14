"use client";
import { useContext } from "react";
import { OAuthContext } from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/hooks/use-oauth-provider-value-hook/use-oauth-provider-value-hook";

export const useOauth = () => {
  const context = useContext(OAuthContext);

  if (!context) {
    throw new Error("useOauth() called outside of OAuthProvider");
  }

  return context;
};
