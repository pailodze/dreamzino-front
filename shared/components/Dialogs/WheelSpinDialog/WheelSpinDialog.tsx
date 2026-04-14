import { Modal, ModalContent } from "@heroui/modal";
import { FC } from "react";
import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import CloseDialogButton from "@/shared/components/CloseDialogButton/CloseDialogButton";
import LuckyWheel from "@/shared/components/LuckyWheel/LuckyWheel";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { WHEEL_SPIN_PRIZES_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-prizes-constant/wheel-spin-prizes.constant";
import { WHEEL_SPIN_BLOCKS_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-blocks-constant/wheel-spin-blocks.constant";
import { useWheelSpin } from "@/shared/components/Dialogs/WheelSpinDialog/hooks/use-wheel-spin-hook/use-wheel-spin.hook";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { WHEEL_SPIN_BUTTONS_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-buttons-constant/wheel-spin-buttons.constant";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import {useTranslations} from "next-intl";

interface Props extends IDialogProps {
  availableTicketsCount: number;
}

const WheelSpinDialog: FC<Props> = (props) => {
  const { myLuckyRef, ticketsCount, onSpinEnd, onSpinWheel } = useWheelSpin(
    props.availableTicketsCount,
  );
  const t = useTranslations();
  
  return (
    <Modal
      hideCloseButton={true}
      size={"lg"}
      className="max-w-[378px] h-[512px] bg-transparent bg-[url('/images/wheel-spin/wheel-spin-bg.webp')] bg-cover"
      isOpen={props.isOpen}
    >
      <ModalContent className="p-4 pt-5">
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col gap-9">
            <div className="self-end">
              <CloseDialogButton
                dialogId={props.id}
                className={"!bg-[#FFFFFF1a]"}
              />
            </div>
            <div className="relative">
              <Image
                src="/images/wheel-spin/crypto-wheel.webp"
                width={274}
                height={274}
                className="absolute -top-4 z-20 left-[calc(50%-137px)]"
                alt="Crypto Wheel"
              />
              <LuckyWheel
                blocks={WHEEL_SPIN_BLOCKS_CONSTANT}
                height={"340px"}
                width={"340px"}
                defaultConfig={{
                  offsetDegree: 15,
                  speed: 1,
                  accelerationTime: 2000,
                  decelerationTime: 3500,
                }}
                buttons={WHEEL_SPIN_BUTTONS_CONSTANT}
                prizes={WHEEL_SPIN_PRIZES_CONSTANT}
                ref={(r: HTMLCanvasElement) => (myLuckyRef.current = r)}
                onStart={onSpinWheel}
                onEnd={onSpinEnd}
              />
              <div className='absolute -bottom-8 w-full flex justify-center'>
                  <div className='max-w-[196px] w-full'>
                    <Button onClick={onSpinWheel} fullWidth={true} size={ButtonSizeEnum.Lg} variant={ButtonVariantEnum.Primary}>
                      {t('wheel.spinAndWin')}
                    </Button>
                  </div>
              </div>
            </div>
          </div>
          <Typography
            type={TypographyTypeEnum.BodyThreeMedium}
            htmlTag={TypographyHtmlTagEnum.Div}
            className="self-center"
          >
            {t('notifications.youHave')} {ticketsCount} {t("ticket")}
          </Typography>
        </div>
      </ModalContent>
    </Modal>
  );
};

export default WheelSpinDialog;
