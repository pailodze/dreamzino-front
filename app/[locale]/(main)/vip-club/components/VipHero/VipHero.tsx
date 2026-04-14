"use client";

import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface VipHeroProps {
  isLoggedIn: boolean;
}

export default function VipHero({ isLoggedIn }: VipHeroProps) {
  const { open } = useDialog();
  const t = useTranslations('vipClub');

  const handleSignUpClick = () => {
    open(DialogsEnum.AuthDialog, {authType: 'sign-up'});
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* Desktop Layout */}
      <div className="hidden md:flex w-full relative aspect-[1280/381] items-end justify-center px-16 py-7">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              alt=""
              className="absolute h-[124.02%] left-0 max-w-none top-[-9.67%] w-full object-cover"
              src="/images/vip/hero-bg-desktop.png"
              fill
              sizes="100vw"
            />
          </div>
          <div className="absolute bg-gradient-to-b from-[50.137%] from-[rgba(0,5,20,0)] inset-0 to-[#000514]" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-center gap-4 w-full max-w-[500px]">
          <div className="flex items-start w-full">
            <div className="flex flex-col items-start justify-center w-full">
              <p className="font-gilroy font-black text-4xl leading-10 text-pure-white text-center w-full whitespace-pre-wrap h-[38px]">
                {t('welcomeToLegends')}
              </p>
            </div>
          </div>
          <p className="font-gilroy font-medium text-lg leading-6 text-text-secondary text-center w-[490px] whitespace-pre-wrap capitalize">
            {t('heroDescription')}
          </p>
          {!isLoggedIn && (
            <button
              onClick={handleSignUpClick}
              className="bg-primary hover:bg-primary/90 transition-colors font-gilroy font-bold text-base leading-6 text-black px-8 py-3 rounded-lg"
            >
              {t('becomeLegendNow')}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden w-full flex flex-col gap-2">
        <div className="relative w-full aspect-[360/141]">
          <Image
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none max-w-none"
            src="/images/vip/hero-bg-mobile.png"
            fill
            sizes="100vw"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center gap-3 w-full px-4">
          <div className="flex items-start w-full">
            <div className="flex flex-col items-start justify-center w-full">
              <p className="font-gilroy font-black text-base leading-[23.443px] text-pure-white text-center w-full whitespace-pre-wrap">
                {t('welcomeToLegends')}
              </p>
            </div>
          </div>
          <p className="font-gilroy font-medium text-xs leading-4 text-text-secondary text-center w-full whitespace-pre-wrap capitalize">
            {t('heroDescription')}
          </p>
          {!isLoggedIn && (
            <button
              onClick={handleSignUpClick}
              className="bg-primary hover:bg-primary/90 transition-colors font-gilroy font-bold text-sm leading-5 text-black px-6 py-2.5 rounded-lg w-full"
            >
              {t('becomeLegendNow')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
