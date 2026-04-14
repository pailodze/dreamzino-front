"use client";

import { useState, useEffect } from "react";
import useAuthStore from "@/shared/stores/auth.store";

const COUNTDOWN_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

export function useCountdown(): string {
  const createdAt = useAuthStore((s) => s.user?.createdAt);

  const [countdownStr, setCountdownStr] = useState<string>("23:59:59");

  useEffect(() => {
    const tick = (): void => {
      let remaining: number;
      if (createdAt) {
        const end = new Date(createdAt).getTime() + COUNTDOWN_DURATION_MS;
        remaining = Math.max(0, end - Date.now());
      } else {
        // Not logged in — show static 23:59:59
        remaining = COUNTDOWN_DURATION_MS - 1000;
      }
      const h = Math.floor(remaining / 3600000);
      const m = Math.floor((remaining % 3600000) / 60000);
      const s = Math.floor((remaining % 60000) / 1000);
      setCountdownStr(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [createdAt]);

  return countdownStr;
}
