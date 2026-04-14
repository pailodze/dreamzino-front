"use client";
import { ComponentType, FC, PropsWithChildren, useEffect } from "react";
import useDialogsStore from "@/shared/stores/dialogs.store";
import { DialogManager } from "@/shared/utils/dialog-manager/dialog-manager";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useSearchParams } from "next/navigation";
const DialogsProvider: FC<PropsWithChildren> = (props) => {
  const { activeDialogs } = useDialogsStore();
  const { open } = useDialog();
  const searchParams = useSearchParams();
  const dialogType = searchParams.get("dialog");

  useEffect(() => {
    if (dialogType) {
      open(dialogType as unknown as DialogsEnum, {});
    }
  }, [dialogType, open]);

  return (
    <>
      {props.children}
      {activeDialogs.map(({ id, type, props, isOpen }) => {
        const DialogComponent = DialogManager[type] as ComponentType<
          {
            id: string;
            isOpen: boolean;
          } & typeof props
        >;

        return <DialogComponent key={id} id={id} isOpen={isOpen} {...props} />;
      })}
    </>
  );
};

export default DialogsProvider;
