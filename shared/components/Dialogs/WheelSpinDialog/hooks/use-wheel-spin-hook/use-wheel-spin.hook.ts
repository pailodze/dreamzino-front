"use client";
import { useRef, useState } from "react";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
import { LuckyWheel } from "@lucky-canvas/react";
import { useSWRConfig } from "swr";
import { userService } from "@/shared/services/user.service";
import { WHEEL_SPIN_PRIZES_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-prizes-constant/wheel-spin-prizes.constant";
import useBalanceStore from "@/shared/stores/balance.store";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { IBonusClaimByType } from "@/shared/types/interfaces/bonus-claim-by-type.interface";
import { FREESPIN_HISTORY_SWR_KEY } from "@/app/[locale]/(main)/wheel/components/PromoHistory";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import useFreespinTooltipStore from "@/shared/stores/freespin-tooltip.store";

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
