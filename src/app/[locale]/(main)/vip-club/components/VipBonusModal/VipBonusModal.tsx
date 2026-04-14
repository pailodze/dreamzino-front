"use client";

import { FC, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Modal, ModalBody, ModalContent } from "@heroui/modal";
import { Button as HeroButton } from "@heroui/button";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import ComponentContainer from "@/shared/components/ComponentContainer";
import CloseIcon from "@/shared/components/Icons/CloseIcon";
import WarningIcon from "@/shared/components/Icons/WarningIcon";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import Dialog from "@/shared/components/Dialogs/Dialog";

interface BonusDetail {
  emoji: string;
  textKey: string;
}

interface BonusSection {
  titleKey: string;
  emoji: string;
  items: BonusDetail[];
}

interface Props extends IDialogProps {
  title: string;
  imageSrc: string;
  sections: BonusSection[];
}

const VipBonusModal: FC<Props> = ({
  id,
  isOpen,
  title,
  imageSrc,
  sections,
}) => {
  const { close } = useDialog();
  const t = useTranslations('vipClub');

  const handleClose = () => {
    close(id);
  };

  const handleButtonClick = () => {
    close(id);
  };
  const depositBonusTitle = t('depositBonus');
  const isDepositBonus = title === depositBonusTitle;
  const showMobileImage = false; // hide mobile hero image for all bonuses
  const showDesktopImage = false; // hide desktop hero image for all bonuses

  const renderItemText = (item: BonusDetail) => {
    const translatedText = t(item.textKey as any);

    if (item.textKey === "guaranteedPrize") {
      return <span className="text-[#FFC72C] font-semibold">{translatedText}</span>;
    }

    if (translatedText?.includes(":")) {
      const [label, ...restParts] = translatedText.split(":");
      const restText = restParts.join(":").trimStart();

      if (label && restText) {
        return (
          <>
            <span className="font-semibold text-[#FFC72C]">{label}:</span>
            {restText && <span className="ml-1">{restText}</span>}
          </>
        );
      }
    }

    return <span>{translatedText}</span>;
  };

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={handleClose}
      placement="center"
      hideCloseButton
      isDismissable
      disableAnimation
      id={id}
      title={title}
    >
      <ModalContent>
        <ModalBody className="p-0 flex items-start justify-center md:items-center md:justify-center">
          <div
            className={`relative w-full max-w-[900px] max-h-[100dvh] overflow-hidden pb-6 md:mt-0`}
          >
            {showMobileImage && (
              <div
                className={`relative flex md:hidden items-center justify-center w-fit mx-auto z-[999] ${
                  title === t('weeklyRakeback')
                    ? "top-[-20px] mt-6"
                    : title === t('wheelSpin')
                    ? "mt-5 top-[17px]"
                    : title === t('increasedRakeback')
                    ? "mt-5 top-[10px]"
                    : title === t('dedicatedVipManager')
                    ? "mt-5 top-[48px]"
                    : title === t('randomBonuses')
                    ? "mt-5 top-[30px]"
                    : title === t('exclusivePromotions')
                    ? "mt-5 top-[32px]"
                    : title === depositBonusTitle
                    ? "mt-5 top-[30px]"
                    : "mt-5"
                }`}
              >
                <Image
                  src={imageSrc}
                  alt={title}
                  width={212}
                  height={212}
                  className="object-contain drop-shadow-2xl "
                />
              </div>
            )}

            {showDesktopImage && (
              <div
                className={`hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 w-[198px] h-[183px] items-center justify-center z-40 ${
                  title === t('increasedRakeback') || title === t('cashback') || title === t('weeklyRakeback')
                    ? "md:-top-[10px]"
                    : "md:-top-[40px]"
                }`}
              >
                <Image
                  src={imageSrc}
                  alt={title}
                  width={212}
                  height={212}
                  className="object-contain drop-shadow-2xl"
                />
              </div>
            )}

            <ComponentContainer
              padding="p-4 pt-4 md:p-5"
              borderRadius="rounded-2xl"
              gap="gap-0"
              alignItems="stretch"

              className={`relative bg-elevation z-10 font-gilroy text-white`}
            >
              <div className="w-full flex flex-col">
                <div className="flex items-center justify-between mb-[12px] flex-shrink-0">
                  <h2 className="text-white font-gilroy leading-[32px] text-[24px] font-semibold">
                    {title}
                  </h2>
                  <HeroButton
                    onPress={handleClose}
                    className="w-10 h-10 min-w-10 min-h-10 rounded-lg bg-elevation-dark border border-white/20 flex items-center justify-center"
                  >
                    <CloseIcon className="flex-shrink-0" />
                  </HeroButton>
                </div>

                <div className="no-scrollbar overflow-y-auto overscroll-contain max-h-[calc(100dvh-260px)] md:max-h-[calc(100dvh-320px)]">
                  {isDepositBonus ? (
                    <>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white font-gilroy font-semibold text-[14px] leading-[24px]">
                          {t('welcomeBonusHighlights')}
                        </span>
                        <span className="text-[14px] leading-[18px] font-gilroy font-semibold text-[#FFC72C]">
                          {t('maxBet')}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="rounded-xl bg-elevation-dark px-5 py-4">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="text-white font-gilroy font-semibold text-[14px] leading-[22px]">
                                {t('firstDeposit')}
                              </p>
                              <p className="text-right text-[12px] leading-[18px] font-gilroy text-white">
                                <span className="opacity-70">{t('upTo')} </span>
                                <span className="text-[14px] font-semibold text-primary">1,000 USDT</span>
                              </p>
                            </div>
                            <p className="mt-2 text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('activateFor')} <span className="font-semibold">50%</span>
                            </p>
                            <p className="text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('wageringRequirement')}: <span className="font-semibold">40x</span>
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl bg-elevation-dark px-5 py-4">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="text-white font-gilroy font-semibold text-[14px] leading-[22px]">
                                {t('secondDeposit')}
                              </p>
                              <p className="text-right text-[12px] leading-[18px] font-gilroy text-white">
                                <span className="opacity-70">{t('upTo')} </span>
                                <span className="font-semibold text-primary">5,000 USDT</span>
                              </p>
                            </div>
                            <p className="mt-2 text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('activateFor')} <span className="font-semibold">50%</span>
                            </p>
                            <p className="text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('wageringRequirement')}: <span className="font-semibold">35x</span>
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl bg-elevation-dark px-5 py-4">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-baseline justify-between gap-4">
                              <p className="text-white font-gilroy font-semibold text-[14px] leading-[22px]">
                                {t('thirdDeposit')}
                              </p>
                              <p className="text-right text-[14px] leading-[18px] font-gilroy text-white">
                                <span className="opacity-70">{t('upTo')} </span>
                                <span className="font-semibold text-primary">10,000 USDT</span>
                              </p>
                            </div>
                            <p className="mt-2 text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('activateFor')} <span className="font-semibold">50%</span>
                            </p>
                            <p className="text-white/80 font-gilroy text-[12px] leading-[18px]">
                              {t('wageringRequirement')}: <span className="font-semibold">25x</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2">
                        <h3 className="text-white font-gilroy font-semibold text-[18px] leading-[24px] mb-3">
                          {t('wageringRequirement')}
                        </h3>

                        <div className="rounded-xl bg-elevation-dark px-5 py-4 mb-4">
                          <p className="text-white/80 font-gilroy text-[14px] leading-[20px]">
                            {t('wageringRequirementDesc')}
                          </p>
                          <p className="text-white/80 font-gilroy text-[14px] leading-[20px] mt-3">
                            {t('claimWelcomeBonus')}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl bg-primary/10 px-5 py-4 flex items-start gap-3 mt-4">
                        <div className="flex w-7 h-7 rounded-full mt-[2px]">
                          <WarningIcon width="24px" height="24px" />
                        </div>
                        <p className="text-primary font-gilroy text-[14px] leading-[20px] font-medium">
                          {t('importantActivateBonus')}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-6">
                        {sections.map((section, sectionIndex) => (
                          <div
                            key={sectionIndex}
                            className="rounded-xl bg-elevation-dark  px-5 py-4"
                          >
                            <h3 className="flex items-center justify-between gap-2 mb-3 font-gilroy leading-[24px] text-[16px] font-semibold">
                              <span className="flex items-center gap-2">
                                <span className="text-2xl">{section.emoji}</span>
                                {t(section.titleKey as any)}
                              </span>
                            </h3>

                            <ul className="space-y-2">
                              {section.items.map((item, itemIndex) => {
                                const translatedText = t(item.textKey as any);
                                const isLabeledText = translatedText?.includes(":");
                                const showBullet = !isLabeledText && !!item.emoji;

                                return (
                                  <li
                                    key={itemIndex}
                                    className="flex items-start text-[14px] leading-[20px] text-white/80"
                                  >
                                    {showBullet && (
                                      <span className="flex-shrink-0 mt-[3px] mr-2 text-base">
                                        {item.emoji}
                                      </span>
                                    )}
                                    <span>{renderItemText(item)}</span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <Button
                  variant={ButtonVariantEnum.Primary}
                  size={ButtonSizeEnum.Large}
                  onClick={handleButtonClick}
                  className="w-full mt-4"
                >
                  {t('gotIt')}
                </Button>
              </div>
            </ComponentContainer>
          </div>
        </ModalBody>
      </ModalContent>
    </Dialog>
  );
};

export default VipBonusModal;
