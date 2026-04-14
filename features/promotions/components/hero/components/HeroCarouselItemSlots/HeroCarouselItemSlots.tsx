import Button from "@/components/ui/button/Button";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {IUser} from "@/types/user";
import {useRouter} from "next/navigation";
import HeroCard from "@/components/common/hero-card/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const HeroCarouselItemSlots = ({user}: Props) => {
    const t = useTranslations('hero');
    const router = useRouter();

    const handleButtonClick = () => {
        router.push('/slots')
    }

    return (
        <HeroCard
            preserveImagePosition
            title={t('slotsTitle')}
            caption={t('slotsCaption')}
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(21, 29, 50, 0.2) 4.07%, rgba(40, 97, 255, 0.2) 100%)'
            }}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('slotsDescription'),
                mobile: t('slotsDescription')
            }}
            desktopImage={{
                src: "/images/hero/zeus-desktop.webp",
                width: 686,
                height: 616,
                vw: 54,
                position: {right: 0, bottom: 0}
            }}
            mobileImage={{
                src: "/images/hero/zeus.png",
                width: 232,
                height: 209,
                position: {right: -64, bottom: -64}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('browseGames')}
                </Button>
            }
        />
    );
};

export default HeroCarouselItemSlots;
