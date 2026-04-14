"use client";

import { FC } from "react";
import CloseDialogIcon from "@/shared/components/Icons/CloseDialogIcon";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { Button } from "@heroui/button";
import clsx from "clsx";

export interface CloseDialogButtonProps {
  dialogId?: string;
  className?: string;
  onCloseButtonClick?: () => void;
}

const CloseDialogButton: FC<CloseDialogButtonProps> = (props) => {
  const { close } = useDialog();

  return (
    <Button
      onPress={() => {
        if (props.onCloseButtonClick) {
          props.onCloseButtonClick();
          return;
        } else if (props.dialogId) {
          close(props.dialogId);
        }
      }}
      className={clsx(
        "p-1 flex-shrink-0 min-h-0 min-w-0 w-fit h-fit rounded-lg  bg-surface-contrast-light-20",
        props.className,
      )}
    >
      <CloseDialogIcon />
    </Button>
  );
};

export default CloseDialogButton;
