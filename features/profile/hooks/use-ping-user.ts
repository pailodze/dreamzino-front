"use client";

import { useCallback } from "react";
import { API_CONFIG } from "@/config";
import { getCookie } from "cookies-next/client";
import { userService } from "@/features/profile/services/user";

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
