"use client";

import { useCallback } from "react";
import { COOKIE_NAMES } from "@/config";
import { getCookie } from "cookies-next/client";
import { userService } from "@/features/profile/services/user";
import { getCookieName } from "@/lib/get-cookie-name";

export const usePingUser = () => {
  const ping = useCallback(() => {
    if (!!getCookie(getCookieName(COOKIE_NAMES.AccessToken))) {
      setInterval(() => {
        userService.ping();
      }, 30000);
    }
  }, []);

  return { ping };
};
