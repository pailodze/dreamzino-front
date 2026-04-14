'use client'
import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {getCdnUrl} from "@/lib/cdn-url";
import {Link} from "@/i18n/navigation";
import {FC} from "react";
import {useTranslations} from "next-intl";

interface Props {
    onClose: () => void;
}

const NotificationJourneyCard: FC<Props> = (props) => {
    const t = useTranslations('notifications');
    const backgroundImageUrl = getCdnUrl("/images/notifications/journey-background.png");

    const onClick = () => {
        props.onClose?.()
    }

    return <div className='h-[147px] rounded-[16px] w-full flex flex-col justify-between p-5 bg-cover' style={{
        backgroundImage: `url(${backgroundImageUrl})`,
    }}>
        <div className='flex flex-col'>
            <h2 className='font-gilroy font-semibold text-[16px] leading-[20px] text-primary'>{t('journeyTitle')}</h2>
            <span className='font-gilroy font-bold text-[20px] leading-[24px] text-white'>{t('journeyRewardsAwait')}</span>
        </div>
        <Button onClick={onClick} as={Link} href='/cosmic-casino' variant={ButtonVariantEnum.Primary} className='w-fit'>{t('journeyContinue')}</Button>
    </div>
}

export default NotificationJourneyCard;