"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  jackpotService,
  IJackpotConfig,
} from "@/shared/services/jackpot.service";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

declare global {
  interface Window {
    jooba: JoobaInstance;
  }
}

interface JoobaInitOptions {
  brandId: string;
  eventId: string;
  playerId: string;
  applicationKey: string;
  log?: boolean;
  root?: HTMLElement;
  style?: {
    model: 1 | 2 | 3;
    src: string;
  };
  media?: {
    key: string;
    type: "lottie" | "img";
    src: string;
  };
}

interface JoobaInstance {
  init: (options: JoobaInitOptions) => void;
  actions: {
    optin: () => void;
    optOut: () => void;
    betJackpot: (params: { wager: number }) => void;
    updateText: (key: string, value: string) => void;
    displayWinner: () => void;
    updateStyle: (style: unknown) => void;
    displayCommunityWin: () => void;
    displayJackpotWin: () => void;
    animateFooterToHeader: () => void;
    restart: () => void;
  };
  restart: () => void;
  setSettings: (settings: unknown) => void;
  events: {
    on: (event: string, callback: (...args: unknown[]) => void) => void;
  };
}

interface UseJoobaParams {
  playerId: string | null;
  gameId?: number;
}

const JOOBA_POSITION_KEY = "jooba-widget-last-position";

function clampStoredPosition() {
  const raw = sessionStorage.getItem(JOOBA_POSITION_KEY);
  if (!raw) return;

  try {
    const { left, top } = JSON.parse(raw);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (left < 0 || top < 0 || left > vw - 50 || top > vh - 50) {
      sessionStorage.removeItem(JOOBA_POSITION_KEY);
    }
  } catch {
    sessionStorage.removeItem(JOOBA_POSITION_KEY);
  }
}

let joobaInitialized = false;
let joobaConfig: IJackpotConfig | null = null;

function loadJoobaScript(cdnUrl: string): Promise<void> {
  const scriptUrl = cdnUrl.endsWith("/") ? `${cdnUrl}dist/jooba.js` : `${cdnUrl}/dist/jooba.js`;
  return new Promise((resolve, reject) => {
    if (window.jooba) {
      resolve();
      return;
    }
    const existing = document.querySelector(
      `script[src="${scriptUrl}"]`
    );
    if (existing) {
      if (window.jooba) return resolve();
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Jooba script"))
      );
      return;
    }
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Jooba script"));
    document.head.appendChild(script);
  });
}

export const useJooba = (params: UseJoobaParams) => {
  const { playerId, gameId } = params;
  const playerIdRef = useRef(playerId);
  playerIdRef.current = playerId;

  const [isLoading, setIsLoading] = useState(true);
  const [isAvailable, setIsAvailable] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [containerEl, setContainerEl] = useState<HTMLDivElement | null>(null);
  const containerRef = useCallback((el: HTMLDivElement | null) => {
    setContainerEl(el);
  }, []);

  useEffect(() => {
    if (!playerId || !containerEl) return;

    let cancelled = false;

    (async () => {
      setIsLoading(true);
      setError(null);

      try {
        if (!joobaConfig) {
          const response = await jackpotService.getConfig();
          if (!response.data || !response.data.enabled) {
            setIsAvailable(false);
            setIsLoading(false);
            return;
          }
          joobaConfig = response.data;
        }

        setIsAvailable(true);
        await loadJoobaScript(joobaConfig.cdnUrl);

        if (cancelled || joobaInitialized || !containerEl) return;

        const { brandId, applicationKey, eventId: configEventId } = joobaConfig;

        clampStoredPosition();

        window.jooba.init({
          brandId,
          eventId: gameId ? String(gameId) : configEventId,
          playerId: playerIdRef.current || "guest",
          applicationKey,
          root: containerEl,
          log: false,
        });

        joobaInitialized = true;

        // Widget positioning handled by CSS (#jooba-widget-wrapper in globals.scss)

        // Constrain widget inside viewport during drag
        const constrainWidgetToViewport = () => {
          const widget = document.getElementById("jooba-widget-wrapper");
          if (!widget) return;

          const rect = widget.getBoundingClientRect();
          const vw = window.innerWidth;
          const vh = window.innerHeight;

          if (rect.left < 0) {
            widget.style.left = "0px";
          } else if (rect.right > vw) {
            widget.style.left = vw - rect.width + "px";
          }

          if (rect.top < 0) {
            widget.style.top = "0px";
          } else if (rect.bottom > vh) {
            widget.style.top = vh - rect.height + "px";
          }
        };

        document.addEventListener("mousemove", constrainWidgetToViewport);
        document.addEventListener("touchmove", constrainWidgetToViewport);

        window.jooba.events.on("optin", (data: unknown) => {
          gtag.capture("jackpot_optin", data as Record<string, unknown>);
          amp.capture("jackpot_optin", data as Record<string, unknown>);
        });

        window.jooba.events.on("optOut", (data: unknown) => {
          gtag.capture("jackpot_optout", data as Record<string, unknown>);
          amp.capture("jackpot_optout", data as Record<string, unknown>);
        });

        window.jooba.events.on("userWin", (data: unknown) => {
          const winData = data as {
            amount: number;
            currency: string;
            playerId: string;
            displayWinnerAnimation: () => void;
          };
          gtag.capture("jackpot_win", {
            amount: winData.amount,
            currency: winData.currency,
            playerId: winData.playerId,
          });
          amp.capture("jackpot_win", {
            amount: winData.amount,
            currency: winData.currency,
            playerId: winData.playerId,
          });
          winData.displayWinnerAnimation();
        });

        gtag.capture("jackpot_initialized", {
          event_id: gameId ? String(gameId) : "*",
          has_player: !!playerIdRef.current,
        });
        amp.capture("jackpot_initialized", {
          event_id: gameId ? String(gameId) : "*",
          has_player: !!playerIdRef.current,
        });

        setIsLoading(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to initialize jackpot"
        );
        setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
      joobaInitialized = false;
      document
        .querySelectorAll("#jooba-widget-wrapper")
        .forEach((el) => el.remove());
    };
  }, [playerId, containerEl]);

  const betJackpot = useCallback((wager: number) => {
    if (window.jooba && joobaInitialized) {
      window.jooba.actions.betJackpot({ wager });
    }
  }, []);

  const reinitialize = useCallback(() => {
    joobaInitialized = false;
    joobaConfig = null;
  }, []);

  return {
    containerRef,
    isLoading,
    isAvailable,
    error,
    reinitialize,
    betJackpot,
  };
};
