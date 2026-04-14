import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const DepositBonusCarouselItem = ({user}: Props) => {
    const t = useTranslations('hero');
    const {open} = useDialog();

    const handleButtonClick = () => {
        open(DialogsEnum.DepositDialog, {});
    }

    return (
        <HeroCard
            preserveImagePosition
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(29, 23, 41, 0.4) 4.07%, rgba(182, 25, 169, 0.2) 100%)'
            }}
            title={t('depositTitle')}
            caption={t('depositCaption')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 192
            }}
            description={{
                desktop: t('depositDescription'),
                mobile: t('depositDescription')
            }}
            desktopImage={{
                src: "/images/hero/depositbonus.png",
                width: 569,
                height: 335,
                vw: 19,
                position: { right: 0, bottom: 0 },
            }}
            mobileImage={{
                src: "/images/hero/depositbonus.png",
                width: 215,
                height: 253,
                position: { right: -60, bottom: -40 }
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('depositNow')}
                </Button>
            }
        />
    );
};

export default DepositBonusCarouselItem;
