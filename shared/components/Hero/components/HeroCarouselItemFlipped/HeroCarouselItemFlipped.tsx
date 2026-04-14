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

const HeroCarouselItemFlipped = ({user}: Props) => {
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
            flipped
            title={t('mybcStarterPack')}
            caption={t('claimFreespins')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('starterPackDescriptionDesktop'),
                mobile: t('starterPackDescriptionMobile')
            }}
            desktopImage={{
                src: "/images/hero/desktop-hero.webp",
                width: 636,
                height: 362,
                vw: 40,
                position: {left: 6, bottom: 0}
            }}
            mobileImage={{
                src: "/images/hero/hero-banner.webp",
                width: 149,
                height: 165,
                position: {left: 7, top: 11}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {user ? t('checkYourProgress') : t('startYourJourney')}
                </Button>
            }
        />
    );
};

export default HeroCarouselItemFlipped;
