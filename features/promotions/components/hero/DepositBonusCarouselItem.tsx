"use client";
import { FC } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { IUser } from "@/types/user";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import { useOpenWallet } from "@/features/wallet/hooks/use-open-wallet";
import HeroPlayButton from "./HeroPlayButton";

interface Props {
  user: IUser | null;
}

const headingShadow = { textShadow: "0 1px 0 rgba(0,0,0,0.5)" };

const DepositBonusCarouselItem: FC<Props> = ({ user }) => {
  const t = useTranslations("hero");
  const { open } = useDialog();
  const openWallet = useOpenWallet();

  const onClick = () => {
    if (user) {
      openWallet({ tab: "deposit" });
    } else {
      open(DialogsEnum.AuthDialog, { authType: "sign-up" });
    }
  };

  return (
    <>
      {/* Mobile layout */}
      <div className="md:hidden w-full flex justify-center">
        <div className="flex flex-col items-stretch w-full max-w-[351px] pb-8">
          <div className="relative w-full aspect-[351/167] rounded-[22px] overflow-hidden -mb-5">
            <Image
              src="/images/hero/deposit-bonus-mobile.png"
              alt=""
              fill
              sizes="(max-width: 767px) 351px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="relative flex flex-col items-center gap-4 -mb-5">
            <div
              className="flex flex-col items-center text-center whitespace-nowrap"
              style={headingShadow}
            >
              <span className="font-montserrat font-bold text-[10px] leading-4 text-white">
                {t("todayOnly")}
              </span>
              <span className="font-alexandria font-bold text-[18px] leading-[27px] text-white">
                {t("newDepositTitle")}
              </span>
            </div>
            <HeroPlayButton size="mobile" onClick={onClick}>
              {t("play")}
            </HeroPlayButton>
          </div>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:block w-full">
        <div className="relative w-full h-[300px] rounded-[22px] overflow-hidden">
          <Image
            src="/images/hero/deposit-bonus-desktop.png"
            alt=""
            fill
            sizes="(min-width: 768px) 1272px, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute left-8 top-8 flex flex-col items-start gap-8">
            <div className="flex flex-col items-start gap-5">
              <span className="inline-flex items-center justify-center rounded-lg border border-[rgba(198,208,255,0.1)] bg-[#363D54] px-3 py-1 font-alexandria font-semibold text-[16px] leading-6 text-white">
                {t("todayOnly")}
              </span>
              <h2
                className="font-alexandria font-bold text-[39px] leading-[46.8px] text-white max-w-[550px]"
                style={headingShadow}
              >
                {t("newDepositTitleDesktop")}
              </h2>
            </div>
            <HeroPlayButton size="desktop" onClick={onClick}>
              {t("play")}
            </HeroPlayButton>
          </div>
        </div>
      </div>
    </>
  );
};

export default DepositBonusCarouselItem;
