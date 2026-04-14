"use client";
import React, {FC} from "react";
import Typography from "@/shared/components/Typography/Typography";
import {TypographyTypeEnum} from "@/shared/components/Typography/types/enums/typography-type.enum";
import {TypographyHtmlTagEnum} from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Image from "next/image";
import {INotification} from "@/shared/types/interfaces/notification.interface";
import clsx from "clsx";
import {markNotificationAsRead} from "@/shared/actions/notification.actions";
import {mutate} from "swr";
import {formatDate} from "@/shared/helpers/format-date";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {useTranslations} from "next-intl";
import {IFile} from "@/shared/types/interfaces/file.interface";
import {formatNumber} from "@/shared/helpers/format-number";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {Link} from "@/i18n/navigation";
import {getCdnUrl} from "@/lib/cdn-url";

const getBackgroundImage = (levelName: string): string => {
    const name = levelName.toLowerCase();
    if (name.includes("elite")) {
        return getCdnUrl("/images/notifications/elite-bg.png");
    }
    if (name.includes("supreme")) {
        return getCdnUrl("/images/notifications/secondary-bg.png");
    }
    return getCdnUrl("/images/notifications/primary-bg.png");
};

interface Props {
    notification: INotification<{
        requiredWager: number;
        unlockedLevel: number;
        unlockedLevelName: string;
        icon: IFile;
    }>;
}

const NotificationLevelUpCard: FC<Props> = (props) => {
    const t = useTranslations();
    const {close} = useDialog();
    const {data} = props.notification;
    const backgroundImage = getBackgroundImage(data.unlockedLevelName);

    const onGoToProfile = async () => {
        if (!props.notification.viewed) {
            await markNotificationAsRead(props.notification.id);
            await mutate("user/notifications?size=20");
        }
        close(DialogsEnum.NotificationsDrawer, false);
    };

    const onMarkAsRead = async () => {
        await markNotificationAsRead(props.notification.id);
        await mutate("user/notifications?size=20");
    };

    return (
        <div
            className={clsx("flex flex-col justify-center items-start p-5 gap-6 w-full rounded-[16px] bg-cover bg-center bg-no-repeat", {
                "opacity-70": props.notification.viewed,
            })}
            style={{ backgroundImage: `url(${backgroundImage})` }}
        >
            <div className='flex flex-col gap-3 w-full'>
                <div className={'flex justify-between items-center w-full'}>
                    <div className="flex items-center gap-2">
                        <div className="relative h-6 w-6 flex-shrink-0">
                            <Image
                                src={data.icon.fileUrl}
                                alt={data.unlockedLevelName}
                                fill
                                className=" object-contain"
                            />
                        </div>
                        <h2 className="text-[16px] leading-[20px] font-extrabold capitalize text-primary">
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
                <div className='font-gilroy flex items-center gap-2'>
                    <span className='font-semibold text-[12px] leading-[16px] text-[#FFFFFFCC]'>{t('notifications.youHaveReached')}</span>
                    <span className='font-extrabold text-[16px] leading-[20px] text-primary'>{formatNumber(data.requiredWager / 100)} XP</span>
                </div>
            </div>
                <div className={'flex items-center w-full gap-1'}>
                    <Button
                        as={Link}
                        href={'/profile'}
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Medium}
                        onClick={onGoToProfile}
                        fullWidth={true}
                    >
                        {t('notifications.goToProfile')}
                    </Button>
                    {!props.notification?.viewed && (
                        <Button
                            variant={ButtonVariantEnum.Secondary}
                            size={ButtonSizeEnum.Medium}
                            onClick={onMarkAsRead}
                            fullWidth={true}
                        >
                            {t('common.markAsRead')}
                        </Button>
                    )}
                </div>
        </div>
    );
};

export default NotificationLevelUpCard;
