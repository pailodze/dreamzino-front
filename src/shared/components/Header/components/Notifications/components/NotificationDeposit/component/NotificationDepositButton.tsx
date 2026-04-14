import React, { FC } from "react";
import { useTranslations } from "next-intl";
import { INotification } from "@/shared/types/interfaces/notification.interface";
import { markNotificationAsRead } from "@/shared/actions/notification.actions";
import { mutate } from "swr";
import { INotificationTransactionDataInterface } from "@/shared/types/interfaces/notification-transaction-data.interface";
import router from "next/router";
import { Button } from "@heroui/button";


interface Props {
  notification: INotification<INotificationTransactionDataInterface>;
}

const NotificationDepositButton: FC<Props> = (props) => {
  const t = useTranslations();

  const onSeeDetails = async () => {
    if (!props.notification.viewed) {
      await markNotificationAsRead(props.notification.id);
      await mutate("user/notifications?size=20");
    }
    const url = props.notification.data?.url;
    if (url) {
      router.push(String(url));
    }
  };

  const onMarkAsRead = async () => {
    await markNotificationAsRead(props.notification.id);
    await mutate("user/notifications?size=20");
  };

  return (
    <div className={'flex items-center w-full gap-1 h-[36px]'}>
      {props.notification.data?.url && (
        <Button
          onPress={onSeeDetails}
          className="rounded-[6px] bg-[#FFFFFF14] min-h-[36px] h-[36px] w-full min-w-full font-gilroy font-semibold text-[12px] leading-[16px] text-white"
        >
          {t('common.seeDetails')}
        </Button>
      )}
      {!props.notification?.viewed && (
        <Button
          className="rounded-[6px] bg-[#FFFFFF14] min-h-[36px] h-[36px] w-full min-w-full font-gilroy font-semibold text-[12px] leading-[16px] text-white"
          onPress={onMarkAsRead}
        >
          {t('common.markAsRead')}
        </Button>
      )}
    </div>
  )
}

export default NotificationDepositButton;