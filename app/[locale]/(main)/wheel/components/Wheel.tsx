import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { WHEEL_SPIN_PRIZES_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-prizes-constant/wheel-spin-prizes.constant";
import { WHEEL_SPIN_BUTTONS_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-buttons-constant/wheel-spin-buttons.constant";
import { WHEEL_SPIN_BLOCKS_CONSTANT } from "@/shared/components/Dialogs/WheelSpinDialog/constants/wheel-spin-blocks-constant/wheel-spin-blocks.constant";
import LuckyWheel from "@/shared/components/LuckyWheel/LuckyWheel";
import { useWheelSpin } from "@/shared/components/Dialogs/WheelSpinDialog/hooks/use-wheel-spin-hook/use-wheel-spin.hook";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button/Button";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { forwardRef, useImperativeHandle, useState, useEffect, useRef } from "react";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import { IUser } from "@/shared/types/interfaces/user.interface";

export type WheelHandle = {
  spin: () => void;
};

interface Props {
  availableTicketsCount: number;
  user: IUser;
}

const Wheel = forwardRef<WheelHandle, Props>((props, ref) => {
    const { myLuckyRef, ticketsCount, onSpinEnd, onSpinWheel, error } = useWheelSpin(
        props.availableTicketsCount,
      );
    const t = useTranslations();
      const { open } = useDialog();

      const [wheelSize, setWheelSize] = useState(480);
      const rafRef = useRef<number | null>(null);

      useEffect(() => {
        const updateSize = () => {
          if (rafRef.current) return;
          rafRef.current = requestAnimationFrame(() => {
            rafRef.current = null;
            const width = window.innerWidth;
            if (width < 400) {
              setWheelSize(Math.min(width - 80, 300));
            } else if (width < 768) {
              setWheelSize(340);
            } else {
              setWheelSize(480);
            }
          });
        };

        updateSize();
        window.addEventListener('resize', updateSize, { passive: true });
        return () => {
          window.removeEventListener('resize', updateSize);
          if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
      }, []);
      
      useImperativeHandle(
        ref,
        () => ({
          spin: () => {
            onSpinWheel();
          },
        }),
        [onSpinWheel],
      );


      const handleSpin = () => {
        if(!props.user) {
          open(DialogsEnum.AuthDialog, { authType: 'sign-up'});
          return;
        }
        if(ticketsCount > 9) {
          onSpinWheel();
          return;
        }
        open(DialogsEnum.ConfirmWheelSpinDialog, {
          currentMultiplier: ticketsCount,
          onSpin: () => {
            onSpinWheel();
          },
          onWager: () => {
          },
        });
      };

    return (
        <div className="w-full">
            <div className="flex flex-col justify-between h-full w-full">
                <div className="flex flex-col gap-9 w-full">
                <div className="flex flex-col gap-4 w-full">
                    <div className="flex justify-start">
                        <Typography
                            type={TypographyTypeEnum.BodyThreeMedium}
                            htmlTag={TypographyHtmlTagEnum.Div}
                            color="#FBCE04"
                            className="flex items-center gap-3 font-gilroy font-semibold text-[14px] leading-[16px] bg-elevation-dark rounded-lg px-[12px] py-[8px] text-white opacity-80"
                        >
                            {t('wheel.multiplier')} <span className="font-gilroy font-extrabold text-[#FBCE04] text-[16px] leading-[24px]">{ticketsCount ?? 0}x</span>
                        </Typography>
                    </div>
                    <div className="flex justify-center">
                        <LuckyWheel
                            blocks={WHEEL_SPIN_BLOCKS_CONSTANT}
                            height={`${wheelSize}px`}
                            width={`${wheelSize}px`}
                            defaultConfig={{
                                offsetDegree: 15,
                                speed: 20,
                                accelerationTime: 1500,
                                decelerationTime: 2500,
                            }}
                            buttons={WHEEL_SPIN_BUTTONS_CONSTANT}
                            prizes={WHEEL_SPIN_PRIZES_CONSTANT}
                            ref={(r: HTMLCanvasElement) => (myLuckyRef.current = r)}
                            onStart={onSpinWheel}
                            onEnd={onSpinEnd}
                        />
                    </div>
                    <div className='w-full flex flex-col items-center justify-center gap-3'>
                        <div className='max-w-[196px] w-full pt-2 flex justify-center'>
                          <Button onClick={handleSpin} variant={ButtonVariantEnum.Primary} isDisabled={!ticketsCount || ticketsCount < 1}>
                              {!!props.user ? `${ticketsCount > 0 ? ticketsCount : 0}x ${t('wheel.spin')}` : t('auth.signUpToSpin')}
                          </Button>
                        </div>
                        {error && <span className='font-gilroy font-medium text-[12px] leading-[16px] text-error'>{error}</span>}
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
});

export default Wheel;