"use client";

import { useEffect } from "react";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import useWalletStore from "../stores/wallet";
import { MOCK_PAYMENT_METHODS } from "../mocks/payment-methods";
import type { WalletTab } from "../types/flow";
import type { PaymentMethodId } from "../types/payment-method-id";

interface Params {
  id: string;
  initialTab?: WalletTab;
  initialMethodId?: PaymentMethodId;
}

export function useWalletShell({ id, initialTab, initialMethodId }: Params) {
  const { close: closeDialog } = useDialog();
  const {
    activeTab,
    step,
    selectedMethodId,
    amountInput,
    lastTxnRef,
    lastError,
    setTab,
    goTo,
    close: closeStore,
    retry,
    open: openStore,
  } = useWalletStore();

  useEffect(() => {
    openStore({ tab: initialTab, methodId: initialMethodId });
  }, [initialTab, initialMethodId, openStore]);

  const handleClose = () => {
    closeStore();
    closeDialog(id);
  };

  const handleBack = step !== "method-list"
    ? () => {
        if (step === "preview") goTo("method-form");
        else goTo("method-list");
      }
    : undefined;

  const method = MOCK_PAYMENT_METHODS.find((m) => m.id === selectedMethodId);
  const title = step === "method-list" || step === "unverified"
    ? "Cashier"
    : `${activeTab === "deposit" ? "Deposit" : "Withdraw"} via ${method?.label ?? ""}${amountInput ? ` - $${amountInput}` : ""}`;

  const showTabs = step === "method-list";

  return {
    activeTab,
    step,
    lastTxnRef,
    lastError,
    title,
    showTabs,
    setTab,
    retry,
    handleClose,
    handleBack,
  };
}
