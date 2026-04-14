"use client";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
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
