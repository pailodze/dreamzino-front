"use client";
import {FC} from "react";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";
import HeaderNotificationIcon from "@/components/ui/icons/HeaderNotificationIcon";
import FreespinTooltip from "@/features/promotions/components/freespin-tooltip/FreespinTooltip";

interface Props {
    unreadNotificationsCount: number;
}

const NotificationsButton: FC<Props> = ({unreadNotificationsCount}) => {
    const {open} = useDialog();

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => open(DialogsEnum.NotificationsDrawer, {})}
                className="relative flex items-center justify-center w-[34px] h-[34px] rounded-[20px] bg-card-mid border border-secondary-stroke text-secondary hover:bg-[#FFFFFF14] transition-colors"
                aria-label="Notifications"
            >
                <HeaderNotificationIcon />
                {unreadNotificationsCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] px-1 inline-flex items-center justify-center rounded-full bg-[#FF173E] text-[10px] font-bold text-white leading-none">
                        {unreadNotificationsCount}
                    </span>
                )}
            </button>
            <FreespinTooltip position="below" />
        </div>
    );
};

export default NotificationsButton;
