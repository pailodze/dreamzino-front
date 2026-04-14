"use client";

import useDialogsStore from "@/shared/stores/dialogs.store";
import { ComponentProps, useCallback } from "react";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { DialogManager } from "@/shared/utils/dialog-manager/dialog-manager";
import { nanoid } from "nanoid";

export const useDialog = () => {
  const {
    addDialog,
    removeDialog,
    toggleIsOpen,
    toggleIsOpenByType,
    removeDialogByType,
  } = useDialogsStore();

  const close = useCallback(
    (identificator: string | DialogsEnum, isId = true) => {
      if (isId) {
        toggleIsOpen(identificator as string);
      } else {
        toggleIsOpenByType(identificator as DialogsEnum);
      }
      setTimeout(() => {
        if (isId) {
          removeDialog(identificator as string);
        } else {
          removeDialogByType(identificator as DialogsEnum);
        }
      }, 300);
    },
    [toggleIsOpen, toggleIsOpenByType, removeDialog, removeDialogByType],
  );

  const open = useCallback(
    <T extends DialogsEnum>(
      type: T,
      props: Omit<ComponentProps<(typeof DialogManager)[T]>, "id" | "isOpen">,
    ) => {
      const id = nanoid();

      const state = useDialogsStore.getState();

      const alreadyOpen = state.activeDialogs.some(d => d.type === type);
      if (alreadyOpen) return;

      addDialog({
        id,
        isOpen: true,
        type,
        props,
      });
    },
    [addDialog],
  );

  return { open, close };
};
