"use client";
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {INotification} from "@/shared/types/interfaces/notification.interface";
import {FC} from "react";
import Image from "next/image";
import {markNotificationAsRead} from "@/shared/actions/notification.actions";
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";

interface Props {
    notification: INotification<{ ticketCount: number }>;
    onClose: () => void;
}

const NotificationTicket: FC<Props> = ({notification, onClose}) => {
    const t = useTranslations();
    const ticketCount = notification.data.ticketCount;

    const onClick = async () => {
        markNotificationAsRead(notification.id);
        onClose()
    }

    return (
        <div
            className='flex flex-col justify-between relative p-5 min-h-[145px] rounded-[12px] w-full isolate bg-[radial-gradient(50.93%_63.21%_at_50%_50%,#E8364B_0%,#821E2A_100%)] overflow-hidden'>
            <div className='flex flex-col gap-1'>
                <div className='flex flex-col'>
                    <h2 className='font-gilroy font-bold text-[14px] leading-[18px] text-white'>{t('notifications.youHaveReceived')}</h2>
                    <h3 className='font-gilroy font-extrabold text-[16px] leading-[20px] text-white'>
                        <span className='font-black text-primary'>{ticketCount}X</span> {t('notifications.wheelspins')}
                    </h3>
                </div>
                <span className='font-gilroy font-semibold text-[12px] leading-[16px] text-[#FFFFFFCC]'>
                    {notification.content}
                </span>
            </div>
            <div className='max-w-[93px]'>
                <Button as={Link} href='/wheel' onClick={onClick} variant={ButtonVariantEnum.Primary}>{t('notifications.spinNow')}</Button>
            </div>
            <div className='absolute w-[265px] h-full top-0 -right-[60px]'>
                <Image src="/images/notifications/wheel.svg" alt={'Wheel Image'} fill/>
            </div>
        </div>
    )
}

export default NotificationTicket;
