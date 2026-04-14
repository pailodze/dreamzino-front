'use client'
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {addToast} from "@heroui/toast";
import {getCountdownTime} from "@/shared/utils/get-countdown-time/get-countdown-time";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {IBonus} from "@/shared/types/interfaces/bonus.interface";

export const useOpenWheelSpin = (isUserLoggedIn: boolean, wheelSpinBonus: IBonus) => {
  const {open} = useDialog();

  const onWheelSpinClick = () => {
    if (!isUserLoggedIn) {
      open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
      return;
    }

    const {data, canClaim} = wheelSpinBonus;
    const availableTicketsCount = (data as { availableTicketsCount: number })
        .availableTicketsCount;

    if (!canClaim && availableTicketsCount > 0) {
      return addToast({
        title: `Bonus available in ${getCountdownTime(wheelSpinBonus.claimableOnDate)}`,
        color: "danger",
      });
    }

    if (!canClaim && availableTicketsCount === 0) {
      return addToast({title: "You have no tickets", color: "danger"});
    }

    open(DialogsEnum.WheelSpinDialog, {
      availableTicketsCount,
    });
  }

  return { onWheelSpinClick }
}