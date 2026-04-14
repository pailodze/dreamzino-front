"use client";

import {FC, PropsWithChildren, useCallback, useEffect, useState} from "react";
import { useWebsocket } from "@/shared/hooks/use-websocket/use-websocket";
import { getCookie } from "cookies-next/client";
import { userService } from "@/shared/services/user.service";
import { API_CONFIG } from "@/config/config";
import { useDepositStatusToast } from "@/shared/hooks/use-deposit-status-toast-hook/use-deposit-status-toast.hook";
import { ITransaction } from "@/shared/types/interfaces/transaction.interface";
import { usePathname } from "next/navigation";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import usePendingRewardsStore from "@/shared/stores/pending-rewards.store";
import useFreespinTooltipStore from "@/shared/stores/freespin-tooltip.store";
import useBalanceStore from "@/shared/stores/balance.store";
import { notificationsService } from "@/shared/services/notifications.service";
import { NotificationTypeEnum } from "@/shared/types/enums/notification-type.enum";
import useAuthStore from "@/shared/stores/auth.store";

interface Props extends PropsWithChildren {
  transactions: ITransaction[];
}

export const CLOSED_PENDING_TRANSACTION_IDS_LOCAL_STORAGE_KEY =
  "CLOSED_PENDING_TRANSACTION_IDS";

const SocketProvider: FC<Props> = (props) => {
  const [isTransactionsRendered, setIsTransactionsRenderer] = useState(false);
  const { addListener } = useWebsocket();
  const {
    handleDepositNotification,
    addDepositStatusToast,
    doesClosedPendingTransactionOrderIdsIncludeId,
  } = useDepositStatusToast();
  const pathname = usePathname();
  const { open } = useDialog();
  const { pendingRewards, addPendingReward, clearPendingRewards } = usePendingRewardsStore();
  const { setFreespinTooltip } = useFreespinTooltipStore();
  const { fetchBalances } = useBalanceStore();
  const user = useAuthStore((s) => s.user);

  const isOnGamePage = pathname?.includes('/game/');

  const handleDailyWagerCompleted = useCallback((data: {
    data: {
      dayNumber: number;
      freespinCount: number;
      gameName: string;
      gameSlug: string;
      gameImage: string;
    }
  }) => {
    if (isOnGamePage) {
      addPendingReward(data.data);
    } else {
      open(DialogsEnum.RewardDialog, {
        gameName: data.data.gameName,
        gameImageUrl: data.data.gameImage,
        freespinsQuantity: data.data.freespinCount,
        gameSlug: data.data.gameSlug,
        dayNumber: data.data.dayNumber,
      });
    }
  }, [open, isOnGamePage, addPendingReward]);

  useEffect(() => {
    addListener({
      id: 151,
      action: "DAILY_WAGER_COMPLETED",
      update: handleDailyWagerCompleted,
    });
  }, [addListener, handleDailyWagerCompleted]);

  useEffect(() => {
    if (!isOnGamePage && pendingRewards.length > 0) {
      const reward = pendingRewards[0];
      open(DialogsEnum.RewardDialog, {
        gameName: reward.gameName,
        gameImageUrl: reward.gameImage,
        freespinsQuantity: reward.freespinCount,
        gameSlug: reward.gameSlug,
        dayNumber: reward.dayNumber,
      });
      clearPendingRewards();
    }
  }, [isOnGamePage, pendingRewards, open, clearPendingRewards]);

  const handleFreespinReward = useCallback((message: any) => {
    const gameData = message.data?.game || message.data?.data?.game;
    const freespinCount = message.data?.freespinRewardCount ?? message.data?.data?.freespinRewardCount;
    const notificationId = message.notificationId;
    if (gameData && freespinCount) {
      setFreespinTooltip({
        gameImage: gameData.image,
        gameSlug: gameData.slug,
        freespinCount,
        notificationId,
      });
    }
  }, [setFreespinTooltip]);

  useEffect(() => {
    addListener({
      id: 150,
      action: "FREESPIN_REWARD",
      update: handleFreespinReward,
    });
  }, [addListener, handleFreespinReward]);

  const handleVerificationFreespinsUsed = useCallback((message: any) => {
    const data = message.data ?? message.data?.data;
    open(DialogsEnum.VerificationFreespinsUsedDialog, {
      freespinId: data?.freespinId,
      totalWonAmountInUsd: data?.totalWonAmountInUsd ?? 0,
      freespinCount: data?.freespinCount ?? 0,
      source: data?.source ?? "",
      gameImageUrl: data?.gameImageUrl ?? "",
    });
  }, [open]);

  useEffect(() => {
    addListener({
      id: 154,
      action: "VERIFICATION_FREESPINS_USED",
      update: handleVerificationFreespinsUsed,
    });
  }, [addListener, handleVerificationFreespinsUsed]);

  useEffect(() => {
    addListener({
      id: 152,
      action: "BALANCE_UPDATED",
      update: () => fetchBalances(),
    });
  }, [addListener, fetchBalances]);

  useEffect(() => {
    addListener({
      id: 153,
      action: "DEPOSIT",
      update: handleDepositNotification,
    });
  }, [addListener, handleDepositNotification]);

  useEffect(() => {
    if (!props.transactions || isTransactionsRendered) return;

    for (let i = props.transactions.length - 1; i >= 0; i--) {
      const transaction = props.transactions[i]
      if (doesClosedPendingTransactionOrderIdsIncludeId(transaction.orderId))
        return;

      addDepositStatusToast({
        amount: transaction.amount,
        transactionStatus: transaction.transactionStatus,
        orderId: transaction.orderId,
        cryptoCurrencyName: transaction.cryptoCurrency.name,
        digitsInfo: "1.2-2",
      });
    }

    setIsTransactionsRenderer(true)
  }, [addDepositStatusToast, doesClosedPendingTransactionOrderIdsIncludeId, isTransactionsRendered, props.transactions]);

  useEffect(() => {
    const cookieName = API_CONFIG.isStaging
      ? "staging_accessToken"
      : "accessToken";
    if (!!getCookie(cookieName)) {
      userService.ping();
      setInterval(() => {
        userService.ping();
      }, 30000);

      notificationsService.getNotifications({ viewed: 'false', size: 20 }).then((res) => {
        const freespinNotification = res.data?.find(
          (n) => n.type === NotificationTypeEnum.FREESPIN_REWARD
        );
        if (freespinNotification) {
          const data = freespinNotification.data as { game: { image: string; slug: string }; freespinRewardCount: number };
          if (data?.game) {
            setFreespinTooltip({
              gameImage: data.game.image,
              gameSlug: data.game.slug,
              freespinCount: data.freespinRewardCount,
              notificationId: freespinNotification.id,
            });
          }
        }
      }).catch(() => {});

        userService.getUsedUnacknowledgedFreespins().then((res) => {
          if (res.ok && res.data) {
            open(DialogsEnum.VerificationFreespinsUsedDialog, {
              freespinId: res.data.freespinId,
              totalWonAmountInUsd: res.data.totalWonAmountInUsd ?? 0,
              freespinCount: res.data.freespinCount ?? 0,
              source: res.data.source ?? "",
              gameImageUrl: res.data.gameImageUrl ?? "",
            });
          }
        }).catch(() => {});
      }
  }, [setFreespinTooltip, open]);

  return props.children;
};

export default SocketProvider;
