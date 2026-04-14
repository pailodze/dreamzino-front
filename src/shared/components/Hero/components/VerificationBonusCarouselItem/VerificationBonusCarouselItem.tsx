import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import HeroCard from "@/shared/components/HeroCard/HeroCard";

interface Props {
    user: IUser;
}

const VerificationBonusCarouselItem = ({user}: Props) => {
    const {open} = useDialog();

    const handleButtonClick = () => {
        open(DialogsEnum.KycVerificationDialog);
    }

    return (
        <HeroCard
            preserveImagePosition
            className="!bg-transparent rounded-[16px]"
            style={{
                background: 'linear-gradient(77.34deg, #1D1729 -5.59%, #0ECC68 84.79%), rgba(255, 255, 255, 0.04)'
            }}
            title="Find Your Favorite"
            caption="Verification Bonus"
            description={{
                desktop: "Verify your account and claim your bonus via the MYBC Telegram bot.",
                mobile: "Verify your account and claim your bonus via the MYBC Telegram bot."
            }}
            desktopImage={{
                src: "/images/hero/verify-bonus.webp",
                width: 632,
                height: 372,
                vw: 38,
                position: { right: 0, bottom: -20 },
            }}
            mobileImage={{
                src: "/images/hero/verify-bonus.webp",
                width: 239,
                height: 281,
                position: { right: -60, bottom: -40 }
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    Verify Now
                </Button>
            }
        />
    );
};

export default VerificationBonusCarouselItem;
