"use client"
import Image from "next/image";
import { FC } from "react";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import clsx from "clsx";
import { IUser } from "@/shared/types/interfaces/user.interface";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useRouter } from "next/navigation";
import { useCryptoCurrencies } from "@/shared/hooks/use-crypto-currencies/use-crypto-currencies.hook";
import { useTranslations } from "next-intl";

interface Props {
  type?: 'slider' | 'normal'
  className?: string;
  user: IUser;
}

const MainPromotionCard: FC<Props> = ({
  type,
  user
}) => {
const { cryptoIcons } = useCryptoCurrencies();
const router = useRouter();
const { open } = useDialog();
const t = useTranslations('wheel');
const tAuth = useTranslations('auth');

  const onCardClick = () => {
    router.push('/wheel');
  }

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      router.push('/wheel');
    } else {
      open(DialogsEnum.AuthDialog, {authType: 'sign-up' })
    }
  }
  return (
    <div
      onClick={onCardClick}
      className={clsx(
        "flex flex-col items-center justify-start relative bg-[url(/images/main-promotion-bg.webp)] bg-cover bg-center bg-no-repeat rounded-[12px] cursor-pointer",
        {
          'p-6 pt-8 pb-8': type === 'normal',
          'p-4 pt-6 pb-6 h-full md:h-auto': type === 'slider',
        }
      )}
    >
      <div className="flex flex-col items-center gap-2 max-w-[320px] md:max-w-[420px] text-center">
        <h2 className="font-gilroy font-extrabold text-[24px] leading-[26px] md:text-[26px] md:leading-[30px] text-[#F9F9F9]">
          {t('santasWheel')}
        </h2>
        <h3 className="font-gilroy font-extrabold text-[26px] leading-[26px] md:text-[18px] md:leading-[22px] text-primary">
          {t('winFreespinsEveryday')}
        </h3>
        <p className={clsx(
          "font-gilroy text-[12px] leading-[16px] md:text-[14px] md:leading-[18px] text-[#ffffffcc]",
          {
            'hidden md:block': type === 'slider',
          }
        )}>
          {t('wheelDescription')}
        </p>
      </div>

      <div className="mt-4 flex flex-col items-center gap-2">
        <span className="font-gilroy font-bold text-[10px] tracking-[0.12em] uppercase text-[#f9f9f999]">
          {t('weAccept')}
        </span>
        <div className="flex items-center">
          {cryptoIcons.map((crypto) => (
            <Image
              key={crypto.name}
              src={crypto.iconSrc}
              alt={crypto.name}
              width={18}
              height={18}
              className="w-[18px] h-[18px]"
            />
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center w-full">
        <Image
          src="/images/main-promotion-wheel.webp"
          alt="Main Promotion Wheel"
          width={360}
          height={352}
          sizes="(max-width: 768px) 260px, 352px"
          className={clsx("h-auto", {
            'w-[260px] md:w-[352px]': type === 'normal',
            'w-[180px] md:w-[276px]': type === 'slider',
          })}
        />
      </div>

      <div className="mt-6 w-full flex justify-center">
        <Button
          className="flex items-center justify-center px-[28px] py-[12px] w-[150px] h-[40px] rounded-[30px] bg-[radial-gradient(50.93%_63.21%_at_50%_50%,#E8364B_0%,#821E2A_100%)] text-white font-gilroy font-semibold text-[14px] leading-[18px] uppercase tracking-[0.08em] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          variant={ButtonVariantEnum.Primary}
          onClick={handleButtonClick}
        >
          {user ? t('spinToWin') : tAuth('signUp')}
        </Button>
      </div>
    </div>
  );
};
export default MainPromotionCard;


