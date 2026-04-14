import Button from "@/shared/components/Button/Button";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {IUser} from "@/shared/types/interfaces/user.interface";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {useRouter} from "next/navigation";
import HeroCard from "@/shared/components/HeroCard/HeroCard";

interface Props {
    user: IUser;
}

const SlotCashbackCarouselItem = ({user}: Props) => {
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
            className="!bg-transparent rounded-[16px]"
            style={{
                background: 'linear-gradient(74.57deg, #1D1729 9.86%, rgba(247, 147, 26, 0.4) 129.48%), rgba(255, 255, 255, 0.04)'
            }}
            title="Play & Earn"
            caption="SLOTS CASHBACK"
            descriptionMaxWidth={{
                desktop: 593,
                mobile: 176
            }}
            description={{
                desktop: "Earn up to 20% back on all slot games, paid in USDT",
                mobile: "Earn up to 20% back on all slot games, paid in USDT"
            }}
            desktopImage={{
                src: "/images/hero/slot-cashback.webp",
                width: 509,
                height: 290,
                vw: 32,
                position: {right: 0, bottom: 12}
            }}
            mobileImage={{
                src: "/images/hero/slot-cashback.webp",
                width: 149,
                height: 165,
                position: {right: -10, top: 32}
            }}
            footer={
                <Button
                    className="w-fit h-[40px]"
                    variant={ButtonVariantEnum.Primary}
                    onClick={handleButtonClick}
                >
                    Learn More
                </Button>
            }
        />
    );
};

export default SlotCashbackCarouselItem;
