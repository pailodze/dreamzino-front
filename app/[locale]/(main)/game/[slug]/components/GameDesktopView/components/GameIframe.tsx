"use client";
import {useGame} from "@/app/[locale]/(main)/game/[slug]/hooks/use-game-hook";
import {FC, useCallback, useEffect, useMemo, useState} from "react";
import {useRouter} from "@/i18n/navigation";
import useBalanceStore from "@/store/balance";
import FulscreenIcon from "@/components/ui/icons/FullScreenIcon";
import LoadingAnimation from "@/components/ui/loading-animation";
import Button from "@/components/ui/button/Button";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant";
import clsx from "clsx";
import Image from "next/image";
import { GAME_IFRAME_MESSAGES } from "@/config";

interface Props {
  gameSlug: string;
  isUserAuthorized: boolean;
  userActiveCryptoCurrency: string;
  isGameFavorite: boolean;
  isUserFrozenOrSelfExcluded: boolean;
  gameName: string;
  gameProviderName: string;
}

const GameIframe: FC<Props> = (props) => {
  const {
    gameUrl,
    gameFrameRef,
    gameViewRef,
    height,
    onFullScreenClick,
    launchGame,
    gameError,
  } = useGame({
    gameSlug: props.gameSlug,
    isUserAuthorized: props.isUserAuthorized,
    userActiveCryptoCurrency: props.userActiveCryptoCurrency,
    isUserFrozenOrSelfExcluded: props.isUserFrozenOrSelfExcluded,
  });

  const router = useRouter();
  const [iframeLoadCount, setIframeLoadCount] = useState(0);
  const { fetchBalances } = useBalanceStore();

  const doesUserHasFreespinsButCountryIsRestricted = useMemo(() => (gameError as any)?.error === 'GAME_COUNTRY_RESTRICTED_WITH_FREESPINS', [gameError]);


  const handleBackToLobbyClick = useCallback(() => {
    fetchBalances();
    router.replace("/");
  }, [router, fetchBalances]);

  const handleRetryClick = () => {
    launchGame();
  }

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
        handleBackToLobbyClick();
        return;
      }

      // Handle retry action
      if (event.data?.action === 'retry') {
        handleRetryClick();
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
        handleBackToLobbyClick();
      }
    };

    window.addEventListener('message', handlePostMessage);
    return () => window.removeEventListener('message', handlePostMessage);
  }, [handleBackToLobbyClick]);

  // Detect iframe navigation
  const handleIframeLoad = useCallback(() => {
    setIframeLoadCount((prev) => prev + 1);

    // Try to detect if iframe navigated to exit page
    try {
      const iframe = gameFrameRef.current;
      if (iframe) {
        const iframeUrl = iframe.contentWindow?.location.href;
        if (iframeUrl?.includes('/game/exit')) {
          handleBackToLobbyClick();
        }
      }
    } catch {
      // Cross-origin - can't access iframe URL
    }
  }, [gameFrameRef, handleBackToLobbyClick]);

  return (
    <div className="flex flex-col gap-5">
      <div
        className={clsx("rounded-none md:rounded-[12px] overflow-hidden", {
          'md:border-transparent': !doesUserHasFreespinsButCountryIsRestricted,
          'md:border-[#E8364B] md:border-[4px]': doesUserHasFreespinsButCountryIsRestricted,
          'bg-gradient-to-b from-[rgba(26,23,38,0.4)] to-[#E8364B]': doesUserHasFreespinsButCountryIsRestricted,
        })}
        style={{ height }}
        ref={gameViewRef}
      >
        {!doesUserHasFreespinsButCountryIsRestricted && (
          gameUrl ? (
            <iframe
              src={gameUrl}
              style={{ height: height }}
              className="md:rounded-2xl w-full"
              ref={gameFrameRef}
              onLoad={handleIframeLoad}
            ></iframe>
          ) : <LoadingAnimation loop />
        )}
        {doesUserHasFreespinsButCountryIsRestricted && (
            <div className='h-full w-full flex-1 flex items-center justify-center'>
              <div className='flex flex-col gap-4 items-center px-4 md:px-0 md:max-w-[398px] w-full'>
                <Image src="/images/error/error image.webp" alt={'Unsucesfull Image'} width={98} height={120} />
                <h4 className='font-gilroy font-semibold text-[20px] leading-[28px] text-white text-center'>
                  This Game Is Restricted In Your Country, Please Disable VPN or Contact Support
                </h4>
                <div className='max-w-[172px] w-full'>
                  <Button variant={ButtonVariantEnum.Primary} fullWidth={true}>Go To Slots</Button>
                </div>
              </div>
            </div>
        )}
      </div>
      <div className="px-4 md:px-0 hidden md:block">
        <div className="py-5 px-6 rounded-[16px] backdrop-blur-[100px] bg-[#ffffff14] flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="font-gilroy font-bold text-[20px] leading-[24px] text-white">{props.gameName}</h1>
            <h2 className="font-gilroy font-semibold text-[16px] leading-[24px] text-[#ffffff80]">
              <span className="text-[#ffffff99]">by </span>
              <span className="text-primary">{props.gameProviderName}</span>
            </h2>
          </div>
          <div onClick={onFullScreenClick} className="cursor-pointer">
            <FulscreenIcon />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameIframe;
