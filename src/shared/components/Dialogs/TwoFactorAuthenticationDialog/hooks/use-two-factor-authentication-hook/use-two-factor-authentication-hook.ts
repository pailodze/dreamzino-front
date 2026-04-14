"use client";

import { useEffect, useState } from "react";
import { ITotp } from "@/shared/types/interfaces/totp.interface";
import { userService } from "@/shared/services/user.service";

export const useTwoFactorAuthentication = () => {
  const [totpInfo, setTotpInfo] = useState<ITotp>();

  useEffect(() => {
    userService.getTotpSecretAndUrl().then((res) => setTotpInfo(res.data));
  }, []);

  return { totpInfo }
};
