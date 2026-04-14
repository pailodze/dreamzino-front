"use client";
import { useViewport } from "@/shared/hooks/use-viewport-hook";
import { useEffect, useState } from "react";

export const useGamePlatform = () => {
  const [platformSupport, setPlatformSupport] = useState<string>();
  const { isMobile } = useViewport();

  useEffect(() => {
    setPlatformSupport(isMobile ? "MOBILE_SUPPORT" : "DESKTOP_SUPPORT");
  }, [isMobile]);

  return { platformSupport };
};
