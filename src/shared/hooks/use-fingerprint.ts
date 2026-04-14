"use client";

import { useCallback } from "react";
import { useVisitorData } from "@fingerprint/react";

export const useFingerprint = () => {
  const { getData } = useVisitorData({ immediate: false });

  const getVisitorId = useCallback(async (): Promise<string | undefined> => {
    try {
      const result = await getData();
      return result?.visitor_id;
    } catch {
      return undefined;
    }
  }, [getData]);

  return { getVisitorId };
};
