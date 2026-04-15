"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fiatDepositService } from "@/features/wallet/services/fiat-deposit";

interface UsePraxisGateOptions {
  enabled: boolean;
  containers: {
    card_number: string;
    card_holder: string;
    exp: string;
    cvv: string;
  };
}

export function usePraxisGate({ enabled, containers }: UsePraxisGateOptions) {
  const instanceRef = useRef<PraxisGateInstance | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    const init = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Wait for PraxisGate SDK to be available
        let retries = 0;
        while (!window.PraxisGate && retries < 20) {
          await new Promise((r) => setTimeout(r, 500));
          retries++;
        }

        if (!window.PraxisGate) {
          setError("PraxisGate SDK failed to load");
          return;
        }

        // Get HPF session token from backend
        const sessionRes = await fiatDepositService.getHpfSession();
        if (cancelled) return;

        if (!sessionRes?.data?.authToken) {
          setError("Failed to get HPF session token");
          return;
        }

        // Initialize PraxisGate instance
        instanceRef.current = new window.PraxisGate({
          sessionToken: sessionRes.data.authToken,
          containers,
          onValid: () => setIsValid(true),
          onInvalid: () => setIsValid(false),
          onLoad: () => setIsReady(true),
          css: {
            "font-size": "14px",
            "font-family": "Inter, sans-serif",
            color: "#ffffff",
            "background-color": "transparent",
            border: "none",
            outline: "none",
            padding: "0",
            height: "100%",
            width: "100%",
          },
        });
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || "Failed to initialize PraxisGate");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    init();

    return () => {
      cancelled = true;
      if (instanceRef.current?.destroy) {
        instanceRef.current.destroy();
      }
      instanceRef.current = null;
      setIsReady(false);
      setIsValid(false);
    };
  }, [enabled]);

  const tokenizeCard = useCallback(async (): Promise<string | null> => {
    if (!instanceRef.current) {
      setError("PraxisGate not initialized");
      return null;
    }

    try {
      const token = await instanceRef.current.tokenizeCard();
      return token;
    } catch (err: any) {
      setError(err.message || "Card tokenization failed");
      return null;
    }
  }, []);

  return {
    isReady,
    isValid,
    isLoading,
    error,
    tokenizeCard,
  };
}
