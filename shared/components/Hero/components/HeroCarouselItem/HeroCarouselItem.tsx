import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {useRouter} from "next/navigation";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const HeroCarouselItem = ({user}: Props) => {
    const t = useTranslations('hero');
    const router = useRouter();
    const {open} = useDialog();

    const handleButtonClick = () => {
        if (user) {
            router.push('/starter-pack')
        } else {
            open(DialogsEnum.AuthDialog, {authType: 'sign-up'})
        }
    }

    return (
        <HeroCard
            priority
            preserveImagePosition
            mobileOverflowVisible
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(21, 19, 9, 0.2) 4.07%, rgba(251, 206, 4, 0.2) 100%)'
            }}
            title={t('welcomeJourneyTitle')}
            caption={t('welcomeClaimFreespins')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('welcomeDescription'),
                mobile: t('welcomeDescription')
            }}
            desktopImage={{
                src: "/images/hero/desktop-hero.webp",
                width: 630,
                height: 358,
                vw: 44,
                position: {right: 6, bottom: 0}
            }}
            mobileImage={{
                src: "/images/hero/hero-banner.webp",
                width: 180,
                height: 199,
                position: {right: -32, bottom: 0}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {user ? t('checkYourJourney') : t('startYourJourney')}
                </Button>
            }
        />
    );
};

export default HeroCarouselItem;