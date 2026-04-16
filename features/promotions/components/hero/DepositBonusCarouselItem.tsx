"use client";
import {FC} from "react";
import {IUser} from "@/types/user";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";
import {useOpenWallet} from "@/features/wallet/hooks/use-open-wallet";
import {useTranslations} from "next-intl";
import Button from "@/components/ui/button/Button";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant";

interface Props {
    user: IUser | null;
}

const DepositBonusCarouselItem: FC<Props> = ({user}) => {
    const t = useTranslations("hero");
    const {open} = useDialog();
    const openWallet = useOpenWallet();

    const onClick = () => {
        if (user) {
            openWallet({ tab: "deposit" });
        } else {
            open(DialogsEnum.AuthDialog, {authType: "sign-up"});
        }
    };

    return (
        <div className="relative w-full h-[176px] md:h-[323px] rounded-[16px] overflow-hidden bg-[#0C0D12] flex flex-col items-center justify-end px-4 py-4 md:py-8">
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "url('/images/hero/deposit-bonus-character.png')",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center top",
                    backgroundSize: "contain",
                }}
            />
            <div className="absolute inset-x-0 bottom-0 h-[60%] pointer-events-none bg-[linear-gradient(180deg,rgba(12,13,18,0)_0%,rgba(12,13,18,0.85)_50%,#0C0D12_100%)]" />
            <div className="relative z-10 flex flex-col items-center gap-1 md:gap-2 w-full">
                <span className="font-gilroy font-medium text-[12px] md:text-[14px] leading-[16px] text-white/80 text-center">
                    {t("todayOnly")}
                </span>
                <h2 className="font-gilroy font-black text-[22px] md:text-[36px] leading-[27px] md:leading-[40px] text-white text-center">
                    {t("newDepositTitle")}
                </h2>
                <p className="font-gilroy font-medium text-[14px] md:text-[16px] leading-[18px] md:leading-[22px] text-white/70 text-center">
                    {t("newDepositSubtitle")}
                </p>
                <Button variant={ButtonVariantEnum.Primary} className="w-[163px] h-[40px] mt-2" onClick={onClick}>
                    {t("play")}
                </Button>
            </div>
        </div>
    );
};

export default DepositBonusCarouselItem;
