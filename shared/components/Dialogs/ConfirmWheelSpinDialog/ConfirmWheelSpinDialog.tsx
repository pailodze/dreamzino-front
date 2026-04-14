import { IDialogProps } from "@/shared/types/interfaces/dialog-props.interface";
import Button from "../../Button/Button";
import { ButtonVariantEnum } from "../../Button/types/enums/button-variant.enum";
import Dialog from "../Dialog";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useTranslations } from "next-intl";
import { Progress } from "@heroui/progress";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Props extends IDialogProps {
    currentMultiplier: number;
    onSpin: () => void;
    onWager: () => void;
}


export default ({ currentMultiplier, onSpin, onWager, id, isOpen }: Props) => {

    const { close } = useDialog();
    const [style, setStyle] = useState({});
    const router = useRouter();

    const t = useTranslations();
    const onSpinClick = () => {
        onSpin();
        close(id);
    }

    const onWagerClick = () => {
        router.push("/slots");
        close(id);
    }

      useEffect(() => {
        if (!currentMultiplier) return;
        const progressValue = currentMultiplier * 10;
    
        setTimeout(() => {
          let translateX: string;
          if (progressValue < 1) {
            translateX = "1px";
          } else if (progressValue > 99) {
            translateX = "calc(100% - 1px)";
          } else {
            translateX = `calc(${progressValue}% - 1px)`;
          }
    
          setStyle({ transform: `translateX(${translateX})` });
        }, 100);
      }, [currentMultiplier]);


    return (
        <Dialog
            id={id}
            isOpen={isOpen}
            placement="center"
            title="Spin Early or Go for 10x?"
            className="scrollbar-hide overflow-hidden"
        >
            <div className="text-center text-white font-gilroy font-semibold text-[16px] leading-[20px] opacity-60">
                Spinning now will lock your current multiplier and lose the chance to reach 10x.
            </div>
            <div className="flex gap-2 flex-col bg-elevation-dark rounded-[8px] p-4">
                <div className="flex gap-1 font-gilroy font-semibold text-white text-[16px] leading-[16px]">
                    <div className="text-primary flex-1"
                        style={style}
                    >
                        {currentMultiplier}x
                    </div>
                    <div>10x</div>
                </div>
                <Progress
                    value={currentMultiplier}
                    maxValue={10}
                    className="w-full h-[3px] rounded-[3px]"
                    
                />
            </div>
            <div className="flex gap-4 justify-center">
                <Button
                    variant={ButtonVariantEnum.Secondary}
                    onClick={onSpinClick}
                    className="flex-1"
                >
                    {t('wheel.spinEarly')} ({currentMultiplier}x)
                </Button>
                <Button
                    variant={ButtonVariantEnum.Primary}
                    onClick={onWagerClick}
                    className="flex-1"
                >
                    {t('wheel.goFor10x')}
                </Button>
            </div>
        </Dialog>
    )
}