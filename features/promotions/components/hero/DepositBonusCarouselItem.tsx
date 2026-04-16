"use client";
import { FC } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { IUser } from "@/types/user";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";
import type { HeroBannerPublic } from "@/features/promotions/services/hero-banner";

interface Props {
  user: IUser | null;
  banner?: HeroBannerPublic;
}

const FALLBACK_MOBILE_IMAGE = "/images/hero/deposit-bonus-mobile.png";
const FALLBACK_DESKTOP_IMAGE = "/images/hero/deposit-bonus-desktop.png";

const playButtonBaseClass =
  "relative flex items-center justify-center rounded-full border-2 border-[#49b5f5] font-alexandria font-semibold text-white whitespace-nowrap transition-transform active:scale-[0.98]";

const playButtonBaseStyle = {
  backgroundImage: "linear-gradient(to right, #30397b, #5868e1)",
  boxShadow:
    "0 4px 4px rgba(0,0,0,0.25), 0 0 24px rgba(88,104,225,0.54)",
  textShadow: "0 0 12px rgba(0,0,0,0.7)",
};

const playButtonInnerGlow =
  "pointer-events-none absolute -inset-0.5 rounded-full shadow-[inset_0_5px_12px_rgba(73,181,245,0.7),inset_0_-5px_12px_rgba(73,181,245,0.7)]";

const DepositBonusCarouselItem: FC<Props> = ({ user, banner }) => {
  const t = useTranslations("hero");
  const { open } = useDialog();

  const mobileImage = banner?.imageContent?.imageMobile ?? FALLBACK_MOBILE_IMAGE;
  const desktopImage =
    banner?.imageContent?.imageDesktop ?? FALLBACK_DESKTOP_IMAGE;

  const onClick = () => {
    if (user) {
      open(DialogsEnum.DepositDialog, {});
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
              src={mobileImage}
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
              style={{ textShadow: "0 1px 0 rgba(0,0,0,0.5)" }}
            >
              <span className="font-montserrat font-bold text-[10px] leading-4 text-white">
                {t("todayOnly")}
              </span>
              <span className="font-alexandria font-bold text-[18px] leading-[27px] text-white">
                {t("newDepositTitle")}
              </span>
            </div>
            <button
              type="button"
              onClick={onClick}
              className={`${playButtonBaseClass} px-16 py-2 text-[16px] leading-6`}
              style={playButtonBaseStyle}
            >
              {t("play")}
              <span aria-hidden className={playButtonInnerGlow} />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop layout */}
      <div className="hidden md:block w-full">
        <div className="relative w-full h-[300px] rounded-[22px] overflow-hidden">
          <Image
            src={desktopImage}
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
                style={{ textShadow: "0 1px 0 rgba(0,0,0,0.5)" }}
              >
                {t("newDepositTitleDesktop")}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClick}
              className={`${playButtonBaseClass} px-20 py-3 text-[25px] leading-[35px]`}
              style={playButtonBaseStyle}
            >
              {t("play")}
              <span aria-hidden className={playButtonInnerGlow} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DepositBonusCarouselItem;
