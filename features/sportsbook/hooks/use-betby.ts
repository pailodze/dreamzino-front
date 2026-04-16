"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { sportService } from "@/features/sportsbook/services/sports";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet";
import { useLocale } from "next-intl";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import useAuthStore from "@/store/auth";
import { useViewport } from "@/hooks/use-viewport";
import { BT_RENDERER_SCRIPT_URL, HEADER_HEIGHT, MOBILE_NAVBAR_HEIGHT } from "@/config";

declare global {
  interface Window {
    BTRenderer: new () => BTRendererInstance;
  }
}

interface BTRendererInstance {
  initialize: (options: BTRendererOptions) => BTRendererInstance;
  updateOptions: (options: Partial<BTRendererOptions>) => void;
  kill: () => void;
}

interface BTRendererOptions {
  brand_id: string;
  token: string | null;
  themeName: string;
  lang: string;
  target: HTMLElement;
  minFrameHeight: number;
  betSlipOffsetTop: number;
  betSlipOffsetBottom: number;
  betSlipOffsetRight?: number;
  betslipZIndex: number;
  stickyTop: number;
  onTokenExpired?: () => Promise<string>;
  onRouteChange?: (...args: unknown[]) => void;
  onLogin?: () => void;
  onRegister?: () => void;
  onSessionRefresh?: () => void;
  onRecharge?: () => void;
}

interface UseBetbyParams {
  isUserAuthorized: boolean;
  isUserFrozenOrSelfExcluded: boolean;
}

export const useBetby = (params: UseBetbyParams) => {
  const { isUserAuthorized, isUserFrozenOrSelfExcluded } = params;
  const { open } = useDialog();
  const openWallet = useOpenWallet();
  const locale = useLocale();
  const activeCryptoCurrency = useAuthStore((state) => state.user?.activeCryptoCurrency);
  const { isMobile } = useViewport();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const btInstanceRef = useRef<BTRendererInstance | null>(null);
  const scriptLoadedRef = useRef(false);
  const initializingRef = useRef(false);
  const prevCurrencyRef = useRef(activeCryptoCurrency);
  const sessionIdRef = useRef<string | null>(null);

  const loadScript = useCallback((): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (scriptLoadedRef.current && window.BTRenderer) {
        resolve();
        return;
      }

      const existingScript = document.querySelector(`script[src="${BT_RENDERER_SCRIPT_URL}"]`);
      if (existingScript) {
        if (window.BTRenderer) {
          scriptLoadedRef.current = true;
          resolve();
        } else {
          existingScript.addEventListener("load", () => {
            scriptLoadedRef.current = true;
            resolve();
          });
          existingScript.addEventListener("error", () => reject(new Error("Failed to load BTRenderer script")));
        }
        return;
      }

      const script = document.createElement("script");
      script.src = BT_RENDERER_SCRIPT_URL;
      script.async = true;
      script.onload = () => {
        scriptLoadedRef.current = true;
        resolve();
      };
      script.onerror = () => reject(new Error("Failed to load BTRenderer script"));
      document.head.appendChild(script);
    });
  }, []);

  const refreshToken = useCallback(async (): Promise<string> => {
    if (sessionIdRef.current) {
      const response = await sportService.refreshToken(sessionIdRef.current);
      if (response.data?.token) {
        return response.data.token;
      }
    }
    // Fallback: full re-init if no sessionId or refresh failed
    const response = await sportService.initSportsIframe(locale);
    if (response.data?.token) {
      if (response.data.sessionId) {
        sessionIdRef.current = response.data.sessionId;
      }
      return response.data.token;
    }
    throw new Error("Failed to refresh token");
  }, [locale]);

  const initializeBetby = useCallback(async () => {
    if (isUserFrozenOrSelfExcluded) {
      open(DialogsEnum.SelfExclusionWarningDialog, {});
      return;
    }

    if (initializingRef.current) return;
    initializingRef.current = true;

    setIsLoading(true);
    setError(null);

    try {
      await loadScript();

      const response = await sportService.initSportsIframe(locale);

      if (!response.data) {
        throw new Error("Failed to initialize sportsbook");
      }

      const { token, brandId, themeName, sessionId } = response.data;
      if (sessionId) {
        sessionIdRef.current = sessionId;
      }

      if (!brandId) {
        throw new Error("Missing brand_id from sportsbook init");
      }

      if (!containerRef.current) {
        throw new Error("Container not found");
      }

      if (btInstanceRef.current) {
        btInstanceRef.current.kill();
      }

      btInstanceRef.current = new window.BTRenderer().initialize({
        brand_id: brandId,
        token: isUserAuthorized ? token : null,
        themeName: themeName || "default",
        lang: locale,
        target: containerRef.current,
        minFrameHeight: 700,
        betSlipOffsetTop: HEADER_HEIGHT,
        betSlipOffsetBottom: isMobile ? MOBILE_NAVBAR_HEIGHT : 0,
        ...(!isMobile && { betSlipOffsetRight: 80 }),
        betslipZIndex: 49,
        stickyTop: HEADER_HEIGHT,
        onTokenExpired: isUserAuthorized ? refreshToken : undefined,
        onRouteChange: () => {
          // Handle route changes if needed
        },
        onLogin: () => {
          open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
        },
        onRegister: () => {
          open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
        },
        onSessionRefresh: () => {
          // Session refresh handled by onTokenExpired
        },
        onRecharge: () => {
          openWallet({ tab: "deposit" });
        },
      });

      // Capture sportsbook initialized event
      gtag.capture('sportsbook_initialized', {
        is_user_authorized: isUserAuthorized,
        locale: locale,
      });
      amp.capture('sportsbook_initialized', {
        is_user_authorized: isUserAuthorized,
        locale: locale,
      });

      setIsLoading(false);
      initializingRef.current = false;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to initialize sportsbook");
      setIsLoading(false);
      initializingRef.current = false;
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUserAuthorized, isUserFrozenOrSelfExcluded, locale, loadScript, open, refreshToken]);

  useEffect(() => {
    initializeBetby();

    return () => {
      if (btInstanceRef.current) {
        btInstanceRef.current.kill();
        btInstanceRef.current = null;
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
      initializingRef.current = false;
    };
  }, [initializeBetby]);

  // Reinitialize when user switches crypto currency (skip initial load)
  useEffect(() => {
    if (prevCurrencyRef.current !== undefined && prevCurrencyRef.current !== activeCryptoCurrency) {
      initializingRef.current = false;
      initializeBetby();
    }
    prevCurrencyRef.current = activeCryptoCurrency;
  }, [activeCryptoCurrency, initializeBetby]);

  // Update betslip offsets when viewport changes
  useEffect(() => {
    if (btInstanceRef.current) {
      btInstanceRef.current.updateOptions({
        betSlipOffsetBottom: isMobile ? MOBILE_NAVBAR_HEIGHT : 0,
        betSlipOffsetRight: isMobile ? 0 : 80,
      });
    }
  }, [isMobile]);

  const updateBetslipOffset = useCallback((top?: number, bottom?: number) => {
    if (btInstanceRef.current) {
      btInstanceRef.current.updateOptions({
        ...(top !== undefined && { betSlipOffsetTop: top }),
        ...(bottom !== undefined && { betSlipOffsetBottom: bottom }),
      });
    }
  }, []);

  return {
    containerRef,
    isLoading,
    error,
    updateBetslipOffset,
    reinitialize: initializeBetby,
  };
};
