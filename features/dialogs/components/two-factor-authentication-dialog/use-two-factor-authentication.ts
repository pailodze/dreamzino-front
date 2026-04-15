"use client";

import { useEffect, useState } from "react";
import { ITotp } from "@/types/totp";
import { userService } from "@/features/profile/services/user";

export const useTwoFactorAuthentication = () => {
  const [totpInfo, setTotpInfo] = useState<ITotp>();

  useEffect(() => {
    userService.getTotpSecretAndUrl().then((res) => setTotpInfo(res.data ?? undefined));
  }, []);

  return { totpInfo }
};
