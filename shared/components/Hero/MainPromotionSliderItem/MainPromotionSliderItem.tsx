"use client";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { IUser } from "@/shared/types/interfaces/user.interface";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useRouter } from "next/navigation";
import HeroCard from "@/shared/components/HeroCard/HeroCard";
import { useTranslations } from "next-intl";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";
import { getTrackingProperties } from "@/shared/hooks/use-tracking-properties";

interface Props {
    user: IUser;
}

const MainPromotionSliderItem = ({ user }: Props) => {
    const { open } = useDialog();
    const router = useRouter();
    const t = useTranslations('hero');

    const handleButtonClick = () => {
        const trackingProps = getTrackingProperties();
        gtag.capture('promo_banner_clicked', {
            banner_id: 'wheel_of_fortune',
            banner_name: 'Wheel of Fortune',
            banner_position: 1,
            ...trackingProps,
        });
        amp.capture('promo_banner_clicked', {
            banner_id: 'wheel_of_fortune',
            banner_name: 'Wheel of Fortune',
            banner_position: 1,
            ...trackingProps,
        });

        if (user) {
            router.push('/wheel')
        } else {
            open(DialogsEnum.AuthDialog, { authType: 'sign-up' })
        }
    }

    return (
        <HeroCard
            className="!bg-transparent rounded-[16px] backdrop-blur-[12px]"
            style={{
                background: 'linear-gradient(72.74deg, rgba(50, 21, 21, 0.4) 4.07%, rgba(232, 48, 48, 0.2) 100%)'
            }}
            title={t('wheelTitle')}
            caption={t('wheelFreespinsCaption')}
            description={{
                desktop: t('wheelSlotDescription'),
                mobile: t('wheelSlotDescription')
            }}
            desktopImage={{
                src: "/images/hero/wheel-banner.png",
                width: 594,
                height: 350,
                vw: 38,
                position: { right: -32, bottom: 0 },
            }}
            mobileImage={{
                src: "/images/hero/wheel-banner.png",
                width: 550,
                height: 646,
                vw: 80,
                position: { right: -104, bottom: 0 }
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    {user ? t('spinNow') : t('signUp')}
                </Button>
            }
        />
    )
}

export default MainPromotionSliderItem;