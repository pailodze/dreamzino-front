"use client";
import React, { FC } from "react";
import Image from "next/image";
import { INotification } from "@/shared/types/interfaces/notification.interface";
import clsx from "clsx";
import { Button } from "@heroui/button";
import { Link } from "@/i18n/navigation";
import CloseDialogButton from "@/shared/components/CloseDialogButton/CloseDialogButton";
import { markNotificationAsRead } from "@/shared/actions/notification.actions";
import { mutate } from "swr";
import { useTranslations } from "next-intl";
import useFreespinTooltipStore from "@/shared/stores/freespin-tooltip.store";

interface Props {
  notification: INotification;
  onClose: () => void;
}

const NotificationFreeSpinsCard: FC<Props> = (props) => {
  const t = useTranslations();
  const { tooltip, clearFreespinTooltip } = useFreespinTooltipStore();
  const image = (props.notification.data as { game: { image: string } })?.game
    ?.image;
  const game = (props.notification.data as { game: { slug: string } })?.game;

  const onDismiss = async () => {
    if (tooltip?.notificationId === props.notification.id) {
      clearFreespinTooltip();
    }
    if (!props.notification.viewed) {
      await markNotificationAsRead(props.notification.id);
      await mutate("user/notifications?size=20");
    }
  };

  const onClick = async () => {
    await onDismiss();
    props.onClose();
  };

  return (
    <div
      className={clsx("flex flex-col gap-6 p-5 w-full min-h-[129px] h-[129px] bg-elevation-dark backdrop-blur-[16px] rounded-[16px] relative overflow-hidden", {
        "opacity-70": props.notification.viewed,
      })}
    >
      <div className="absolute top-2 right-2 z-10">
        <CloseDialogButton
          onCloseButtonClick={onDismiss}
          className="w-6 h-6 bg-elevation rounded-3 p-0"
        />
      </div>
      <div className="max-w-[143px] w-full flex flex-col gap-3">
        <h2 className="font-gilroy font-extrabold text-[16px] leading-[20px] text-white">
          {props.notification.title}
        </h2>
        <Button onPress={onClick} as={Link} href={`/game/${game?.slug}`} className="min-h-10 w-[102px] bg-primary rounded-[12px] py-3 px-4 font-gilroy font-bold text-[14px] leading-[16px] text-[#140900]">
          {t('notifications.playNow').toUpperCase()}
        </Button>
      </div>
      <div className="w-[185px] h-[130px] absolute top-[15px] -right-[49px]">
        <Image src={image} fill alt={game?.slug} />
      </div>
    </div>
  );
};

export default NotificationFreeSpinsCard;