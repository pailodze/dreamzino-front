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

const CashbackPromotionCard = ({user}: Props) => {
    const t = useTranslations('hero');
    const router = useRouter();
    const {open} = useDialog();

    const handleButtonClick = () => {
        if (user) {
            router.push('/cashback')
        } else {
            open(DialogsEnum.AuthDialog, {authType: 'sign-up'})
        }
    }

    return (
        <HeroCard
            preserveImagePosition
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(29, 23, 41, 0.4) 4.07%, rgba(182, 25, 169, 0.2) 100%)'
            }}
            title={t('cashbackTitle')}
            caption={t('cashbackCaption')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('cashbackDescription'),
                mobile: t('cashbackDescription')
            }}
            desktopImage={{
                src: "/images/hero/cashback.png",
                width: 580,
                height: 330,
                vw: 35,
                position: {right: 0, bottom: -20}
            }}
            mobileImage={{
                src: "/images/hero/cashback.png",
                width: 224,
                height: 250,
                position: {right: -20, top: 16}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('learnMore')}
                </Button>
            }
        />
    );
};

export default CashbackPromotionCard;
