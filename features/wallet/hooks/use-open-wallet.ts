"use client";

import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { userService } from "@/features/profile/services/user";
import useWalletStore from "../stores/wallet";
import type { WalletTab } from "../types/flow";

export const useOpenWallet = () => {
  const { open } = useDialog();

  return async (opts?: { tab?: WalletTab; methodId?: string }) => {
    try {
      const res = await userService.getKycStatus();
      useWalletStore.setState({ kycVerified: !!res.data?.verified });
    } catch {
      useWalletStore.setState({ kycVerified: false });
    }
    open(DialogsEnum.WalletDialog, {
      initialTab: opts?.tab ?? "deposit",
      initialMethodId: opts?.methodId,
    });
  };
};
