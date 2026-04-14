  "use client";
  import {useCallback, useEffect, useRef, useState} from "react";
  import { gamesService } from "@/shared/services/game.service";
  import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
  import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
  import {useTranslations} from "next-intl";
    import { gtag } from "@/shared/services/analytics.service";
  import { amp } from "@/shared/services/analytics-v2.service";
  import { useViewport } from "@/shared/hooks/use-viewport-hook";

  const ASPECT_RATIO_WIDTH = 16;
  const ASPECT_RATIO_HEIGHT = 9;

  // Layout heights
  const HEADER_HEIGHT_MOBILE = 64;
  const HEADER_HEIGHT_DESKTOP = 72;
  const MOBILE_NAVBAR_HEIGHT = 70;

  interface IUseGameParams {
    gameSlug: string;
    isUserAuthorized: boolean;
    userActiveCryptoCurrency: string;
    isUserFrozenOrSelfExcluded: boolean;
    isDemoEnabled?: boolean;
    isFullscreenView?: boolean;
  }

  export const useGame = (data: IUseGameParams) => {
    const {
      gameSlug,
      isUserAuthorized,
      userActiveCryptoCurrency,
      isUserFrozenOrSelfExcluded,
    } = data;
    const { open } = useDialog();
    const isDemoEnabled = data.isDemoEnabled ?? false;
    const isFullscreenView = data.isFullscreenView ?? false;
    const { isMobile } = useViewport();

  const [gameUrl, setGameUrl] = useState<string>();
  const [gameError, setGameError] = useState<null | {message: string, providerName?: string, rawMessage:string, status: number, title: string, isRetryButtonAvailable?: boolean}>(null);
  const [isDemo, setIsDemo] = useState(isDemoEnabled);
  const [height, setHeight] = useState<number>(800);
  const [isLandscapeFullscreen, setIsLandscapeFullscreen] = useState(false);
  const isLaunchingRef = useRef(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gameFrameRef = useRef<any>(null);
  const gameViewRef = useRef<HTMLDivElement>(null);
  const t = useTranslations();

    const rafRef = useRef<number | null>(null);

    const calculateAspectRatio = useCallback(() => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        if (!gameViewRef.current) return;

        // Only calculate offsets for mobile
        if (isMobile) {
          // Subtract header, and navbar unless it's fullscreen view (where navbar is hidden)
          const navbarHeight = isFullscreenView ? 0 : MOBILE_NAVBAR_HEIGHT;
          const totalOffset = HEADER_HEIGHT_MOBILE + navbarHeight;

          // Use visualViewport for accurate mobile height (accounts for browser UI)
          const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
          setHeight(viewportHeight - totalOffset);
          return;
        }

        // Desktop: calculate based on aspect ratio, no subtractions
        const availableWidth = gameViewRef.current.clientWidth;
        const aspectRatio = ASPECT_RATIO_WIDTH / ASPECT_RATIO_HEIGHT;
        const heightFromWidth = availableWidth / aspectRatio;

        setHeight(heightFromWidth);
      });
    }, [isMobile, isFullscreenView]);

    const launchGame = useCallback((force = false) => {
      if (isLaunchingRef.current && !force) return;

      setGameError(null);
      isLaunchingRef.current = true;

      if (isUserFrozenOrSelfExcluded) {
        open(DialogsEnum.SelfExclusionWarningDialog, {});
        isLaunchingRef.current = false;
        return;
      }

      gamesService.launchGame(gameSlug, isDemo).then((res) => {
        isLaunchingRef.current = false;
        if (res.status === 500 || res.error === "GAME_LAUNCH_ERROR") {
          const title  = t("errors.unableToStartGame");
          const rawMessage = res.rawMessage ?? t("errors.unexpectedGameError");
          const isRetryButtonAvailable = true
          setGameError({ ...res as unknown as {message: string,  rawMessage:string, status: number }, title, rawMessage, isRetryButtonAvailable});

          // Capture game launch error
          gtag.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_LAUNCH_ERROR',
            error_message: rawMessage,
          });
          amp.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_LAUNCH_ERROR',
            error_message: rawMessage,
          });
          return;
        }

        if (res.error === "GAME_LAUNCH_PROVIDER_MAINTENANCE") {
          const title  = t("errors.scheduledMaintenance");
          const rawMessage = res.rawMessage ?? t("errors.gameUnavailableDueTo") + " " + res.providerName + " " + t("errors.scheduledMaintenanceTryLater");
          setGameError({ ...res as unknown as {message: string,  rawMessage:string, status: number, providerName: string }, title, rawMessage, })

          // Capture game launch error due to maintenance
          gtag.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_LAUNCH_PROVIDER_MAINTENANCE',
            provider_name: res.providerName,
          });
          amp.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_LAUNCH_PROVIDER_MAINTENANCE',
            provider_name: res.providerName,
          });
          return;
        }

        if (res.error === "GAME_COUNTRY_RESTRICTED") {
          open(DialogsEnum.GameCountryRestrictedDialog, {});

          // Capture game launch error due to country restriction
          gtag.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_COUNTRY_RESTRICTED',
          });
          amp.capture('game_launch_error', {
            game_slug: gameSlug,
            is_demo: isDemo,
            error_type: 'GAME_COUNTRY_RESTRICTED',
          });
          return;
        }

        if (res.error === "GAME_COUNTRY_RESTRICTED_WITH_FREESPINS") {
          setGameError({ ...res as unknown as {message: string,  rawMessage:string, status: number, providerName: string } })
          return;
        }

        // Capture successful game launch
        gtag.capture('game_launched', {
          game_slug: gameSlug,
          is_demo: isDemo,
          is_user_authorized: isUserAuthorized,
        });
        amp.capture('game_launched', {
          game_slug: gameSlug,
          is_demo: isDemo,
          is_user_authorized: isUserAuthorized,
        });

        setGameUrl(res.data.url);
        calculateAspectRatio();
      });
    }, [gameSlug, isDemo, isUserAuthorized, isUserFrozenOrSelfExcluded, open, t])

    useEffect(() => {
      if (!isUserAuthorized) {
        open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
        return;
      }
      launchGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Auto-fullscreen on landscape rotation (mobile/touch devices only)
    useEffect(() => {
      if (typeof window === "undefined" || !gameUrl) return;

      const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
      if (!isTouchDevice) return;

      const handleOrientationChange = () => {
        const isLandscape = window.matchMedia("(orientation: landscape)").matches;
        console.log("[GameHook] orientation change:", { isLandscape, isTouchDevice, innerWidth: window.innerWidth, innerHeight: window.innerHeight });
        setIsLandscapeFullscreen(isLandscape);

        if (isLandscape) {
          document.body.classList.add("game-landscape-fullscreen");
        } else {
          document.body.classList.remove("game-landscape-fullscreen");
        }
      };

      // Check initial orientation
      handleOrientationChange();

      const orientationMedia = window.matchMedia("(orientation: landscape)");
      orientationMedia.addEventListener("change", handleOrientationChange);

      return () => {
        orientationMedia.removeEventListener("change", handleOrientationChange);
        document.body.classList.remove("game-landscape-fullscreen");
        setIsLandscapeFullscreen(false);
      };
    }, [gameUrl]);

    useEffect(() => {
      if (typeof window === "undefined") return;

      // Calculate on mount
      calculateAspectRatio();

      window.addEventListener("resize", calculateAspectRatio, { passive: true });

      // Listen to visualViewport for mobile browser UI changes (address bar, keyboard)
      window.visualViewport?.addEventListener("resize", calculateAspectRatio);

      return () => {
        window.removeEventListener("resize", calculateAspectRatio);
        window.visualViewport?.removeEventListener("resize", calculateAspectRatio);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }, [calculateAspectRatio]);

    const onFullScreenClick = () => {
      const elem = gameFrameRef.current;
      if (!elem) return;

      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        /* Safari */
        elem.webkitRequestFullscreen();
      } else if (elem.msRequestFullscreen) {
        /* IE11 */
        elem.msRequestFullscreen();
      }
    };

    const onSwitch = (value: boolean) => {
      if (!isUserAuthorized) {
        open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
        return;
      }
      setIsDemo(value);
    };

    return {
      gameUrl,
      gameError,
      onSwitch,
      isDemo,
      gameFrameRef,
      gameViewRef,
      height,
      onFullScreenClick,
      isLandscapeFullscreen,
      launchGame
    };
  };
