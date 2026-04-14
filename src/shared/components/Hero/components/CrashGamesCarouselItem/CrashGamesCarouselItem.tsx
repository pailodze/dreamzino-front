import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useRouter} from "next/navigation";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const CrashGamesCarouselItem = ({user}: Props) => {
    const t = useTranslations('hero');
    const router = useRouter();
    const {open} = useDialog();

    const handleButtonClick = () => {
        if (user) {
            router.push('/crash-games')
        } else {
            open(DialogsEnum.AuthDialog, {authType: 'sign-up'})
        }
    }

    return (
        <HeroCard
            preserveImagePosition
            mobileOverflowVisible
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(50, 21, 21, 0.4) 4.07%, rgba(232, 48, 48, 0.2) 100%)'
            }}
            title={t('findYourTitle')}
            caption={t('favoriteGamesCaption')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('crashGamesDescription'),
                mobile: t('crashGamesDescription')
            }}
            desktopImage={{
                src: "/images/hero/find-your.png",
                width: 700,
                height: 398,
                vw: 22,
                position: { right: 16, bottom: 0 },
                tabletPosition: { right: 16, bottom: 0 },
            }}
            mobileImage={{
                src: "/images/hero/find-your.png",
                width: 182,
                height: 203,
                position: { right: 0, bottom: 8 }
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('exploreGames')}
                </Button>
            }
        />
    );
};

export default CrashGamesCarouselItem;
