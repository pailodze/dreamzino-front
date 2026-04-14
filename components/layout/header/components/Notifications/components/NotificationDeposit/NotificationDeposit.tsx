import { INotification } from "@/types/notification";
import React, { FC } from "react";
import Image from "next/image";
import { TransactionStatusEnum } from "@/types/enums/transaction-status";
import Heading from "@/components/ui/heading/Heading";
import Typography from "@/components/ui/typography/Typography";
import { formatDate } from "@/lib/format-date";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { useTranslations } from "next-intl";
import { toKebabCase } from "@/lib/to-kebab-case";
import NotificationDepositButton from "@/components/layout/header/components/Notifications/components/NotificationDeposit/component/NotificationDepositButton";
import { formatNumber } from "@/lib/format-number";
import { INotificationTransactionDataInterface } from "@/types/notification-transaction-data";
import clsx from "clsx";
import DepositSuccessIcon from "@/components/ui/icons/DepositSuccessIcon";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime)

interface Props {
  notification: INotification<INotificationTransactionDataInterface>;
}

const NotificationDeposit: FC<Props> = (props) => {
  const notificationData = props.notification.data as {
    transactionStatus: TransactionStatusEnum;
    amount: number;
    cryptoCurrencyName: string
  };
  const isNotificationPending = notificationData?.transactionStatus === TransactionStatusEnum.Pending;
  const t = useTranslations();
  if (!props.notification.data) return;

  return (
    <div className={'flex flex-col justify-center p-5 gap-6 w-full bg-[#FFFFFF14] backdrop-blur-[32px] rounded-[16px]'}>
      <div className="flex flex-col gap-3">
        <div className={'flex flex-row justify-between items-center w-full'}>
          <div className="flex items-center gap-2">
            <h2
              className={clsx(
                "font-gilroy font-extrabold text-[16px] leading-[20px]",
                isNotificationPending ? "text-text-warning" : "text-greens"
              )}
            >
              {props.notification.title}
            </h2>
          </div>
          <span className="font-gilroy font-semibold text-[12px] leading-[16px]">
            {dayjs(props.notification.createdAt).fromNow()}

          </span>
        </div>
        <div className={'flex items-center gap-2 w-full'}>
          <span className="text-[12px] leading-[16px] font-semibold text-[#FFFFFFCC]">
            {t('notifications.youHaveReceived')}
          </span>
          <div className='flex items-center gap-2'>
                <span className="font-gilroy font-extrabold text-[16px] leading-[20px] text-white">
                  {formatNumber(notificationData.amount, "1.2-8")}
                </span>
            <Image src={`/icons/crypto/${toKebabCase(notificationData.cryptoCurrencyName)}.svg`}
              className='flex-shrink-0 w-[16px] h-[16px]' width={16} height={16}
              alt={`Crypto ${notificationData.cryptoCurrencyName}`} />
          </div>
        </div>
        <NotificationDepositButton notification={props.notification} />
      </div>
    </div>
  )
}

export default NotificationDeposit;