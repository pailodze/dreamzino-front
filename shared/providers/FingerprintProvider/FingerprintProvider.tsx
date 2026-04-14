"use client";

import { FC, ReactNode } from "react";
import { FingerprintProvider as FpProvider } from "@fingerprint/react";
import { FINGERPRINT_CONFIG } from "@/config/config";

interface Props {
  children: ReactNode;
}

const isDisabled = process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_IS_STAGING === "true";

const FingerprintProvider: FC<Props> = ({ children }) => {
  if (isDisabled) {
    return <>{children}</>;
  }

  return (
    <FpProvider
      apiKey={FINGERPRINT_CONFIG.apiKey}
      region={FINGERPRINT_CONFIG.region}
    >
      {children}
    </FpProvider>
  );
};

export default FingerprintProvider;
