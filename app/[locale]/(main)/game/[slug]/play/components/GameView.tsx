"use client";
import { useGame } from "@/app/[locale]/(main)/game/[slug]/hooks/use-game-hook";
import { FC, useEffect, useState, useCallback } from "react";
import { useRouter } from "@/i18n/navigation";
import useBalanceStore from "@/store/balance";
import LoadingAnimation from "@/components/ui/loading-animation";
import { GAME_IFRAME_MESSAGES } from "@/config";

interface Props {
  gameSlug: string;
  isUserAuthorized: boolean;
  userActiveCryptoCurrency: string;
  isDemo: boolean;
  isUserFrozenOrSelfExcluded: boolean;
}

const GameView: FC<Props> = (props) => {
  const { gameViewRef, gameFrameRef, gameUrl, height, isLandscapeFullscreen } = useGame({
    gameSlug: props.gameSlug,
    isUserAuthorized: props.isUserAuthorized,
    userActiveCryptoCurrency: props.userActiveCryptoCurrency,
    isDemoEnabled: props.isDemo,
    isUserFrozenOrSelfExcluded: props.isUserFrozenOrSelfExcluded,
    isFullscreenView: true,
  });
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);
  const [iframeLoadCount, setIframeLoadCount] = useState(0);
  const router = useRouter();
  const { fetchBalances } = useBalanceStore();

  const handleBackToLobby = useCallback(() => {
    fetchBalances();
    router.replace('/');
  }, [router, fetchBalances]);

  useEffect(() => {
    return () => {
      fetchBalances();
    };
  }, [fetchBalances]);

  useEffect(() => {
    const handlePostMessage = (event: MessageEvent) => {
      // Handle backToLobby from exit page
      if (event.data?.action === GAME_IFRAME_MESSAGES.BackToLobby) {
        try {
          (event.source as Window)?.postMessage({ action: GAME_IFRAME_MESSAGES.BackToLobbyAck }, event.origin || '*');
        } catch {
          // Ignore errors
        }
        handleBackToLobby();
        return;
      }

      // Handle Slotegrator exit events directly (iOS Safari fix)
      const action = event.data?.action || event.data?.type || event.data?.event;
      if (
        action === 'close' ||
        action === 'exit' ||
        action === 'closeGame' ||
        action === 'gameClose' ||
        event.data === 'close' ||
        event.data === 'exit'
      ) {
        handleBackToLobby();
      }
    };

    window.addEventListener('message', handlePostMessage);
    return () => window.removeEventListener('message', handlePostMessage);
  }, [handleBackToLobby]);

  // Detect iframe navigation (fires when iframe src changes, including redirects)
  const handleIframeLoad = useCallback(() => {
    setIsIframeLoaded(true);
    setIframeLoadCount((prev) => prev + 1);

    // Try to detect if iframe navigated to exit page
    try {
      const iframe = gameFrameRef.current;
      if (iframe) {
        const iframeUrl = iframe.contentWindow?.location.href;
        if (iframeUrl?.includes('/game/exit')) {
          handleBackToLobby();
        }
      }
    } catch {
      // Cross-origin - can't access iframe URL, this is expected
    }
  }, [gameFrameRef, handleBackToLobby]);

  const isLoading = !gameUrl || !isIframeLoaded;

  return (
    <div ref={gameViewRef} className="w-full bg-black relative" style={{ height: isLandscapeFullscreen ? '100dvh' : height }}>
      {gameUrl && (
        <iframe
          src={gameUrl}
          style={{ height: isLandscapeFullscreen ? '100dvh' : height }}
          className={`w-full ${isIframeLoaded ? 'opacity-100' : 'opacity-0'}`}
          ref={gameFrameRef}
          onLoad={handleIframeLoad}
        />
      )}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <LoadingAnimation loop />
        </div>
      )}
    </div>
  );
};

export default GameView;
