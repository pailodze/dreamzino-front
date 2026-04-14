import {FC, useCallback, useEffect} from "react";
import Dialog from "@/shared/components/Dialogs/Dialog";
import {IDialogProps} from "@/shared/types/interfaces/dialog-props.interface";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {formatCurrency} from "@/shared/helpers/format-currency";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import { useTranslations } from "next-intl";
import { dailyWagerProgressService } from "@/shared/services/daily-wager-progress.service";

interface Props extends IDialogProps {
    gameName: string;
    gameImageUrl: string;
    freespinsQuantity: number;
    gameSlug: string;
    dayNumber?: number;
}

const RewardDialog: FC<Props> = (props) => {
    const { close } = useDialog();
    const t = useTranslations('wheel');

    useEffect(() => {
        if (props.dayNumber) {
            dailyWagerProgressService.markRewardShown(props.dayNumber);
        }
    }, [props.dayNumber]);

    const handleCancel = useCallback(() => close(props.id), [close, props.id]);

    return <Dialog title={t('youWon')} classNames={{body: '!gap-4', base: 'max-w-[343px]'}} id={props.id} isOpen={props.isOpen}>
        <h2 className='font-gilroy font-semibold text-[20px] leading-[24px] text-center text-white'>{t('congratulationsWon', { count: formatCurrency(props.freespinsQuantity) })}</h2>
        <div className='flex flex-col gap-2 w-full items-center'>
            <Image src={props.gameImageUrl} alt={`${props.gameName} Image`} width={147} height={147} className='w-[147px] h-[147px] rounded-lg' />
            <div className='flex flex-col items-center w-full gap-1'>
                <span className='font-gilroy font-semibold text-[14px] leading-[18px]'>{props.gameName}</span>
                <div className='flex items-center justify-center gap-1 font-gilroy'>
                    <span className='font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFF99]'>{t('quantity')}</span>
                    <span className='font-gilroy font-medium text-[14px] leading-[18px] text-greens'>{props.freespinsQuantity}</span>
                </div>
            </div>
        </div>
        <div className='flex items-center justify-center gap-2 w-full'>
            <Button onClick={handleCancel} fullWidth={true} variant={ButtonVariantEnum.Secondary} size={ButtonSizeEnum.Medium}>{t('cancel')}</Button>
            <Button onClick={handleCancel} fullWidth={true} as={Link} href={`/game/${props.gameSlug}`} variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Medium}>{t('play')}</Button>
        </div>
    </Dialog>
}

export default RewardDialog;