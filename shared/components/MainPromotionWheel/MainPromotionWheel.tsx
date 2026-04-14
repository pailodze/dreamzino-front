"use client";

import Image from "next/image";
import clsx from "clsx";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { IUser } from "@/shared/types/interfaces/user.interface";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useRouter } from "next/navigation";
import { useCryptoCurrencies } from "@/shared/hooks/use-crypto-currencies/use-crypto-currencies.hook";
import { useTranslations } from "next-intl";

interface Props {
  user: IUser;
}

const MainPromotionWheel = ({ user }: Props) => {
  const router = useRouter();
  const { open } = useDialog();
  const { cryptoIcons } = useCryptoCurrencies();
  const t = useTranslations('wheel');
  const tHero = useTranslations('hero');

  const onCardClick = () => {
    router.push("/wheel");
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      router.push("/wheel");
    } else {
      open(DialogsEnum.AuthDialog, { authType: "sign-up" });
    }
  };

  return (
    <div
      onClick={onCardClick}
      className={clsx(
        "flex items-stretch min-h-[389px] justify-between gap-4 md:gap-8 relative bg-[#0B0720] bg-[url(/images/main-promotion-bg.webp)] bg-cover bg-center bg-no-repeat rounded-[24px] px-4 md:px-8 py-6 md:py-8 w-full cursor-pointer",
        "shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
      )}
    >
      <div className="flex flex-col justify-between gap-4 max-w-[460px]">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-gilroy font-extrabold text-[20px] leading-[24px] md:text-[24px] md:leading-[28px] text-[#F9F9F9]">
            {t('santasWheel')}
          </h2>
          <h3 className="font-gilroy font-extrabold text-[22px] leading-[26px] md:text-[28px] md:leading-[32px] text-primary">
            {t('winFreespinsEveryday')}
          </h3>
          <p className="font-gilroy text-[12px] leading-[16px] md:text-[14px] md:leading-[18px] text-[#ffffffcc] max-w-[420px]">
            {t('wheelDescription')}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="font-gilroy font-bold text-[10px] tracking-[0.12em] uppercase text-[#f9f9f999]">
              {t('weAccept')}
            </span>
            <div className="flex items-center gap-1.5">
              {cryptoIcons.map((crypto) => (
                <Image
                  key={crypto.name}
                  src={crypto.iconSrc}
                  alt={crypto.name}
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              ))}
            </div>
          </div>

          <div>
            <Button
              className="mt-1 inline-flex items-center justify-center px-8 py-3 rounded-[999px] bg-primary text-[#1B102F] font-gilroy font-semibold text-[14px] leading-[18px] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
              variant={ButtonVariantEnum.Primary}
              onClick={handleButtonClick}
            >
              {tHero('learnMore')}
            </Button>
          </div>
        </div>
      </div>

      <div
        className="absolute right-0 bottom-0 z-20"
        style={{
          width: 'clamp(280px, 40vw, 520px)',
          aspectRatio: '1594 / 1266'
        }}
      >
        <Image
          src="/images/promotion-wheel.png"
          alt="Main Promotion Wheel"
          fill
          sizes="(max-width: 700px) 280px, (max-width: 1300px) 40vw, 520px"
          className="object-contain object-bottom"
        />
      </div>
    </div>
  );
};

export default MainPromotionWheel;