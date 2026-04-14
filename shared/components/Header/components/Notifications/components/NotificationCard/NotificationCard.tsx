"use client";
import React, { FC, useState } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { INotification } from "@/shared/types/interfaces/notification.interface";
import clsx from "clsx";
import { markNotificationAsRead } from "@/shared/actions/notification.actions";
import { mutate } from "swr";
import { formatDate } from "@/shared/helpers/format-date";
import { useTranslations } from "next-intl";
import router from "next/router";

type NotificationCardData = {
  url?: string;
  game?: { image: string };
  icon?: string;
};

interface Props {
  notification: INotification<NotificationCardData>;
}

const NotificationCard: FC<Props> = (props) => {
  const t = useTranslations();
  const image = props.notification.data?.game?.image;
  const icon = props.notification.data?.icon;

  const onSeeDetails = async () => {
    if (!props.notification.viewed) {
      await markNotificationAsRead(props.notification.id);
      await mutate("user/notifications?size=20");
    }
    if (props.notification.data?.url) {
      router.push(props.notification.data.url);
    }
  };

  const onMarkAsRead = async () => {
    await markNotificationAsRead(props.notification.id);
    await mutate("user/notifications?size=20");
  };

  return (
    <div
      className={clsx("flex flex-col justify-center items-start p-[20px] gap-[24px] w-full h-[177px] bg-[rgba(255,255,255,0.08)] backdrop-blur-[16px] rounded-[16px]", {
        "opacity-70": props.notification.viewed,
      })}
    >
      {/* Header Row */}
      <div className={'flex flex-row justify-between items-center w-full'}>
        <div className="flex items-center gap-2">
          {icon && (
            <span className="text-2xl flex-shrink-0">{icon}</span>
          )}
          <h2
            className={clsx(
              "text-[16px] leading-[20px] font-extrabold capitalize text-white",
            )}
          >
            {props.notification.title}
          </h2>
        </div>
        <Typography
          color="text-text-secondary"
          type={TypographyTypeEnum.BodyFourMedium}
          htmlTag={TypographyHtmlTagEnum.Span}
        >
          {formatDate(props.notification.createdAt)}
        </Typography>
      </div>

      {/* Content Section */}
      <div className={'flex flex-col gap-2 w-full'}>
        <span className="text-[12px] leading-[16px] font-semibold text-[rgba(255,255,255,0.8)]">
          {props.notification.content}
        </span>

        {/* Buttons Row */}
        <div className={'flex items-center w-full mt-3 gap-1 h-[36px]'}>
          {props.notification?.data?.url && (
            <button
              onClick={onSeeDetails}
              className="flex-1 w-full flex items-center justify-center h-[36px] px-[12px] gap-[10px] bg-[rgba(255,255,255,0.08)] rounded-[6px] text-[14px] leading-[18px] text-white font-semibold hover:bg-[rgba(255,255,255,0.15)] transition-colors"
            >
              {t('common.seeDetails')}
            </button>
          )}
          {!props.notification?.viewed && (
            <button
              className="flex-1 w-full flex items-center justify-center h-[36px] px-[12px] gap-[10px] bg-[rgba(255,255,255,0.08)] rounded-[6px] text-[14px] leading-[18px] text-white font-semibold hover:bg-[rgba(255,255,255,0.15)] transition-colors"
              onClick={onMarkAsRead}
            >
              {t('common.markAsRead')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
