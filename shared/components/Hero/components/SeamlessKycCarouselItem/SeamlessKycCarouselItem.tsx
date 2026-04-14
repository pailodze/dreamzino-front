import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useRouter} from "next/navigation";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import {useTranslations} from "next-intl";

interface Props {
    user: IUser;
}

const SeamlessKycCarouselItem = ({user}: Props) => {
    const t = useTranslations('hero');
    const router = useRouter();

    const handleButtonClick = () => {
        router.push('/slots')
    }

    return (
        <HeroCard
            preserveImagePosition
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(74.57deg, rgba(29, 23, 41, 0.4) 9.86%, rgba(247, 147, 26, 0.2) 129.48%), rgba(255, 255, 255, 0.04)'
            }}
            title={t('seamlessKycTitle')}
            caption={t('fastWithdrawalsCaption')}
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: t('kycDescription'),
                mobile: t('kycDescription')
            }}
            desktopImage={{
                src: "/images/hero/fastwithdrawal.png",
                width: 650,
                height: 371,
                vw: 27,
                position: {right: 0, bottom: 12},
                tabletPosition: {right: 0, bottom: 16}
            }}
            mobileImage={{
                src: "/images/hero/fastwithdrawal.png",
                width: 258,
                height: 147,
                position: {right: -40, bottom: -8}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {t('playNow')}
                </Button>
            }
        />
    );
};

export default SeamlessKycCarouselItem;
