import { ComponentProps } from "react";
import { create } from "zustand/react";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { DialogManager } from "@/shared/utils/dialog-manager/dialog-manager";

export type DialogStructure<T extends DialogsEnum = DialogsEnum> = {
  id: string;
  type: T;
  isOpen: boolean;
  props: Omit<ComponentProps<(typeof DialogManager)[T]>, "id" | "isOpen">;
};

interface DialogsStore {
  activeDialogs: DialogStructure[];
  addDialog: (dialog: DialogStructure) => void;
  removeDialog: (id: string) => void;
  toggleIsOpen: (id: string) => void;
  toggleIsOpenByType: (type: DialogsEnum) => void;
  removeDialogByType: (type: DialogsEnum) => void;
}

const useDialogsStore = create<DialogsStore>((set) => ({
  activeDialogs: [],
  addDialog: (dialog: DialogStructure) =>
    set((prevState) => ({
      activeDialogs: [dialog, ...prevState.activeDialogs],
    })),
  removeDialog: (id: string) =>
    set((prevState) => ({
      activeDialogs: prevState.activeDialogs.filter(
        (dialog) => dialog.id !== id,
      ),
    })),
  removeDialogByType: (type: DialogsEnum) =>
      set((prevState) => ({
        activeDialogs: prevState.activeDialogs.filter(
            (dialog) => dialog.type !== type,
        ),
      })),
  toggleIsOpen: (id: string) =>
    set((prevState) => ({
      activeDialogs: prevState.activeDialogs.map((dialog) => {
        if (dialog.id === id) dialog.isOpen = !dialog.isOpen;
        return dialog;
      }),
    })),
  toggleIsOpenByType: (type: DialogsEnum) => {
    set((prevState) => ({
      activeDialogs: prevState.activeDialogs.map((dialog) => {
        if (dialog.type === type) dialog.isOpen = !dialog.isOpen;
        return dialog;
      }),
    }));
  },
}));

export default useDialogsStore;
