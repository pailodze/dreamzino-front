"use client";
import React, {FC, ReactNode} from "react";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import HeaderNotificationIcon from "@/components/ui/icons/HeaderNotificationIcon";
import useHeaderStore from "@/store/header";
import clsx from "clsx";
import FreespinTooltip from "@/features/promotions/components/freespin-tooltip/FreespinTooltip";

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
