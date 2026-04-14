"use client";
import { useCallback } from "react";
import { useToasts } from "@/shared/hooks/use-toasts/use-toasts.hook";
import { ITransactionToast } from "@/shared/types/interfaces/transaction-toast.interface";
import DepositToast from "@/shared/components/DepositToast/DepositToast";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";
import { Toast } from "@/shared/stores/toasts.store";
import useBalanceStore from "@/shared/stores/balance.store";
import { CLOSED_PENDING_TRANSACTION_IDS_LOCAL_STORAGE_KEY } from "@/shared/providers/SocketProvider";

export const useDepositStatusToast = () => {
  const { addToast, removeToast } = useToasts();
  const { fetchBalances } = useBalanceStore();

  const getPendingTransactionOrderIds = useCallback(() => {
    if (typeof window === "undefined" || typeof localStorage?.getItem !== "function") return [];
    const closedPendingTransactionIdsString = localStorage.getItem(
      CLOSED_PENDING_TRANSACTION_IDS_LOCAL_STORAGE_KEY,
    );
    const parsedClosedPendingTransactionIds: string[] = JSON.parse(
      closedPendingTransactionIdsString ?? "[]",
    );
    return parsedClosedPendingTransactionIds;
  }, []);

  const addNewPendingTransactionOrderIdToLocalStorage = useCallback(
    (orderId: string) => {
      if (typeof window === "undefined" || typeof localStorage?.setItem !== "function") return;
      const pendingTransactionOrderIds = getPendingTransactionOrderIds();
      pendingTransactionOrderIds.push(orderId);
      localStorage.setItem(
        CLOSED_PENDING_TRANSACTION_IDS_LOCAL_STORAGE_KEY,
        JSON.stringify(pendingTransactionOrderIds),
      );
    },
    [getPendingTransactionOrderIds],
  );

  const addDepositStatusToast = useCallback(
    ({
      amount,
      transactionStatus,
      orderId,
      cryptoCurrencyName,
    }: ITransactionToast) => {
      addToast({
        id:
          transactionStatus === TransactionStatusEnum.Pending ? orderId : null,
        placement: "bottom-right",
        component: (
          <DepositToast
            transactionStatus={transactionStatus}
            amount={amount}
            digitsInfo={"1.2-2"}
            cryptoCurrencyName={cryptoCurrencyName}
            orderId={orderId}
          />
        ),
        onClose: () => {
          addNewPendingTransactionOrderIdToLocalStorage(orderId);
        },
      } as Toast);
    },
    [addNewPendingTransactionOrderIdToLocalStorage, addToast],
  );

  const handleDepositNotification = useCallback(
    (data: { data: ITransactionToast }) => {
      const isDepositConfirmed =
        data.data.transactionStatus === TransactionStatusEnum.Confirmed;

      if (isDepositConfirmed) {
        fetchBalances();
        removeToast(data.data.orderId);
      }

      addDepositStatusToast(data.data);
    },
    [addDepositStatusToast, removeToast],
  );

  const doesClosedPendingTransactionOrderIdsIncludeId = useCallback(
    (orderId: string) => {
      const pendingTransactionOrderIds = getPendingTransactionOrderIds();
      return pendingTransactionOrderIds.includes(orderId);
    },
    [getPendingTransactionOrderIds],
  );

  return {
    handleDepositNotification,
    addDepositStatusToast,
    doesClosedPendingTransactionOrderIdsIncludeId,
  };
};
