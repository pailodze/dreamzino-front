"use client";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { WalletTabEnum } from "../../types/enums/wallet-tab.enum";
import { addToast } from "@heroui/toast";

export const useWalletDialog = (isUserSelfExcludedOrFrozen: boolean) => {
  const { open } = useDialog();

  const onClick = (activeTab?: WalletTabEnum) => {
    if (isUserSelfExcludedOrFrozen) {
      addToast({
        title: "You are currently self-excluded or your account is frozen",
        color: "danger",
      });
      return;
    }

    open(DialogsEnum.WalletDrawer, { activeTab });
  };

  return { onClick };
};
