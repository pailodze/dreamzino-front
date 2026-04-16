"use client";

import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import type { WalletTab } from "../types/flow";

export const useOpenWallet = () => {
  const { open } = useDialog();

  return (opts?: { tab?: WalletTab; methodId?: string }) => {
    open(DialogsEnum.WalletDialog, {
      initialTab: opts?.tab ?? "deposit",
      initialMethodId: opts?.methodId,
    });
  };
};
