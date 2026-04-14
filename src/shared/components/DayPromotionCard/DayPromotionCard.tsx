'use client';

import Image from "next/image";
import { FC } from "react";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "../Button/types/enums/button-variant.enum";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

interface Props {
  dayText?: string;
  depositRange?: string | number;
  wagerText?: string;
  percentage?: number;
  imageSrc?: string;
  enabled?: boolean;
}

const BASE_FREESPINS = 500;

const DayPromotionCard: FC<Props> = ({
  dayText,
  depositRange,
  wagerText = "10x",
  percentage = 100,
  imageSrc = "/images/promotions/Wager.webp",
  enabled = false,
}) => {
  const rewardFreespins = Math.round((BASE_FREESPINS * percentage) / 100);
  const router = useRouter();
  const { open } = useDialog();
  const t = useTranslations('dayPromotion');

  const displayDayText = dayText || `${t('day')} 1`;
  const displayDepositRange = depositRange || t('depositRange');

  const onCardClick = () => {
    router.push('/starter-pack');
  }

  const onButtonClick = () => {
    open(DialogsEnum.AuthDialog, { authType: 'sign-up' });
  }

  return (
    <div
      onClick={onCardClick}
      className={clsx("flex min-w-[243px] grow h-[395px] flex-shrink-0 flex-col relative items-center justify-end gap-4 p-6 bg-elevation overflow-hidden rounded-[12px] cursor-pointer", {
        'opacity-70': !enabled
      })}>
      <div className="relative">
        <Image
          src={imageSrc}
          alt=""
          width={170}
          height={184}
          className="object-contain absolute inset-0"
          aria-hidden="true"
        />
        <Image
          src={imageSrc}
          alt={dayText ?? ''}
          width={170}
          height={184}
          className="object-contain relative"
        />
      </div>
      <div className="flex flex-col items-center">
        <h3 className="font-gilroy font-bold text-[20px] leading-[24px] text-[#f9f9f9]">
          {displayDayText}
        </h3>
        <div className="flex flex-col gap-1">
          <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[20px] text-center">
            {t('deposit')}:
            &nbsp;
            <span className="font-gilroy font-medium text-[#FFFFFF]">{displayDepositRange}</span>
          </div>
          <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[20px] text-center">
            {t('wager')}:
            &nbsp;
            <span className="font-gilroy font-medium text-[#FFFFFF]">{wagerText}</span>
          </div>
          <div className="font-gilroy font-medium text-[#FFFFFF80] text-[14px] leading-[18px] md:text-[16px] md:leading-[20px] text-center">
            {t('win')}:
            &nbsp;
            <span className="font-gilroy font-medium text-[#FFFFFF]">{rewardFreespins} {t('freespins')}</span>
          </div>
        </div>
      </div>
      <div onClick={(e) => e.stopPropagation()} className='w-full'>
        <Button
            onClick={onButtonClick}
            variant={ButtonVariantEnum.Primary}
            size={ButtonSizeEnum.Large}
            className={clsx("w-full flex-shrink-0 !rounded-[10px]", {
              '!bg-[#00000080] !text-white': !enabled
            })}
            isDisabled={!enabled}
        >
          {enabled ? t('deposit') : t('completePrevious')}
        </Button>
      </div>
    </div>
  );
};

export default DayPromotionCard;
