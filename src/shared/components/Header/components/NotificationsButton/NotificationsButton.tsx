"use client";
import React, {FC, ReactNode} from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import HeaderNotificationIcon from "@/shared/components/Icons/HeaderNotificationIcon";
import useHeaderStore from "@/shared/stores/header.store";
import clsx from "clsx";
import FreespinTooltip from "@/shared/components/FreespinTooltip/FreespinTooltip";

interface Props {
  unreadNotificationsCount: number;
  icon?: ReactNode;
}

const NotificationsButton: FC<Props> = (props) => {
  const { open } = useDialog();
  const { isScrolled } = useHeaderStore();

  const onClick = () => {
    open(DialogsEnum.NotificationsDrawer, {});
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onClick}
        className={clsx(
          "relative flex items-center rounded-[8px] justify-center w-11 h-11 p-2 transition-colors duration-300",
          isScrolled ? "bg-elevation-dark" : "bg-elevation md:bg-elevation-dark"
        )}
      >
          {props?.icon ? props.icon : <HeaderNotificationIcon />}
        {!!props.unreadNotificationsCount && (
          <div className="absolute inline-flex items-center justify-center w-2 h-2 bg-[#FF0000] rounded-full top-2 right-3"></div>
        )}
      </button>
      <FreespinTooltip position="below" />
    </div>
  );
};

export default NotificationsButton;
