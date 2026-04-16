"use client";
import { ComponentType, FC, PropsWithChildren, useEffect, useRef } from "react";
import useDialogsStore from "@/features/dialogs/stores";
import { DialogManager } from "@/lib/dialog-manager";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useSearchParams } from "next/navigation";
const DialogsProvider: FC<PropsWithChildren> = (props) => {
  const { activeDialogs } = useDialogsStore();
  const { open } = useDialog();
  const searchParams = useSearchParams();
  const dialogType = searchParams.get("dialog");
  const resetId = searchParams.get("id");
  const resetToken = searchParams.get("token");
  const hasOpenedResetRef = useRef(false);

  useEffect(() => {
    if (dialogType) {
      open(dialogType as unknown as DialogsEnum, {});
    }
  }, [dialogType, open]);

  useEffect(() => {
    if (resetId && resetToken && !hasOpenedResetRef.current) {
      hasOpenedResetRef.current = true;
      open(DialogsEnum.ResetPasswordDialog, { userId: resetId, token: resetToken });
    }
  }, [resetId, resetToken, open]);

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
