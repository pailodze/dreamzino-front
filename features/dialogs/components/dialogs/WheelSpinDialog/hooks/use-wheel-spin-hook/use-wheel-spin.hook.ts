"use client";
import { useRef, useState } from "react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { LuckyWheel } from "@lucky-canvas/react";
import { useSWRConfig } from "swr";
import { userService } from "@/features/profile/services/user";
import { WHEEL_SPIN_PRIZES_CONSTANT } from "@/features/dialogs/components/dialogs/WheelSpinDialog/constants/wheel-spin-prizes-constant/wheel-spin-prizes.constant";
import useBalanceStore from "@/store/balance";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { IBonusClaimByType } from "@/types/bonus-claim-by-type";
import { FREESPIN_HISTORY_SWR_KEY } from "@/app/[locale]/(main)/wheel/components/PromoHistory";
import { gtag } from "@/lib/services/analytics";
import { amp } from "@/lib/services/analytics-v2";
import useFreespinTooltipStore from "@/features/promotions/stores";

export const useWheelSpin = (availableTicketsCount: number) => {
  const [ticketsCount, setTicketsCount] = useState(availableTicketsCount);
  const [error, setError] = useState<string | null>(null);
  const { open } = useDialog();
  const { mutate } = useSWRConfig();
  const { fetchBalances } = useBalanceStore();
  const { setSpinning } = useFreespinTooltipStore();

  const myLuckyRef = useRef<LuckyWheel>(null);
  const spinResultRef = useRef<IBonusClaimByType | null>(null);

  const onSpinWheel = () => {
    if (!myLuckyRef.current) return;
    setError(null);

    if (ticketsCount < 1) {
      setError("You have no tickets left");
      return;
    }

    if (ticketsCount !== availableTicketsCount) {
      setError("Next spin will be available in 24 hours");
      return;
    }

    setSpinning(true);
    myLuckyRef.current.play();

    userService.spinWheel().then((res) => {
      if (!res.ok) {
        setError(res.message || 'Something went wrong');
        setSpinning(false);
        myLuckyRef.current.stop(0);
        return;
      }
      spinResultRef.current = res.data;
      setTicketsCount(0);
      setTimeout(() => {
        myLuckyRef.current.stop(getIndexWhereWheelHasToStop(res.data.label));
      }, 3000);
    });
  };

  const getIndexWhereWheelHasToStop = (label: string) => {
    return WHEEL_SPIN_PRIZES_CONSTANT.findIndex(
      (p) => p.fonts[0].text === label,
    );
  };

  const onSpinEnd = async () => {
    await fetchBalances();

    // Mutate SWR cache for freespin history
    mutate(
      (key) => Array.isArray(key) && key[0] === FREESPIN_HISTORY_SWR_KEY,
      undefined,
      { revalidate: true }
    );

    if (spinResultRef.current) {
      // Capture wheel spin completed event
      gtag.capture('wheel_spin_completed', {
        prize_label: spinResultRef.current.label,
        game_name: spinResultRef.current.gameName,
        game_slug: spinResultRef.current.gameSlug,
        freespins_quantity: spinResultRef.current.freespinsQuantity,
      });
      amp.capture('wheel_spin_completed', {
        prize_label: spinResultRef.current.label,
        game_name: spinResultRef.current.gameName,
        game_slug: spinResultRef.current.gameSlug,
        freespins_quantity: spinResultRef.current.freespinsQuantity,
      });

      open(DialogsEnum.RewardDialog, {
        gameName: spinResultRef.current.gameName,
        gameImageUrl: spinResultRef.current.gameImage,
        freespinsQuantity: spinResultRef.current.freespinsQuantity,
        gameSlug: spinResultRef.current.gameSlug,
      });
      spinResultRef.current = null;
    }

    setSpinning(false);
  };

  return { myLuckyRef, ticketsCount, onSpinEnd, onSpinWheel, error };
};
