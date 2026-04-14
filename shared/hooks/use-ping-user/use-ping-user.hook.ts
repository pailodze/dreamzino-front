"use client";

import { useCallback } from "react";
import { API_CONFIG } from "@/config/config";
import { getCookie } from "cookies-next/client";
import { userService } from "@/shared/services/user.service";

export const usePingUser = () => {
  const ping = useCallback(() => {
    const cookieName = API_CONFIG.isStaging
      ? "staging_accessToken"
      : "accessToken";
    if (!!getCookie(cookieName)) {
      setInterval(() => {
        userService.ping();
      }, 30000);
    }
  }, []);

  return { ping };
};
