import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const TelegramCarouselItem = ({user}: Props) => {
    const t = useTranslations('hero');

    const handleButtonClick = () => {
        window.open('https://t.me/mybcprizeBot', '_blank')
    }

    return (
        <HeroCard
            preserveImagePosition
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(29, 23, 41, 0.4) 4.07%, rgba(182, 25, 169, 0.2) 100%)'
            }}
            title={t('telegramTitle')}
            caption={t('telegramCaption')}
            description={{
                desktop: t('telegramDescription'),
                mobile: t('telegramDescription')
            }}
            desktopImage={{
                src: "/images/hero/telegram.png",
                width: 540,
                height: 307,
                vw: 22,
                position: { right: 0, bottom: 0 },
            }}
            mobileImage={{
                src: "/images/hero/telegram.png",
                width: 216,
                height: 252,
                position: { right: -40, bottom: 0 }
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('joinNow')}
                </Button>
            }
        />
    );
};

export default TelegramCarouselItem;
