"use client";

import {FC} from "react";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import HeaderProfileIcon from "@/shared/components/Icons/HeaderProfileIcon";
import clsx from "clsx";
import RotateIcon from "@/shared/components/Icons/RotateIcon";

interface KycRequiredSectionProps {
    status?: string;
    dialogId: string;
}

const KycRequiredSection: FC<KycRequiredSectionProps> = ({status, dialogId}) => {
    const {open, close} = useDialog();

    const isPending = status === "PENDING";

    const handleVerifyClick = () => {
        close(dialogId);
        setTimeout(() => {
            open(DialogsEnum.KycVerificationDialog, {
                onComplete: () => {
                    open(DialogsEnum.WithdrawDialog, {});
                },
            });
        }, 350);
    };

    return (
        <div className={clsx(
            'p-4 border-1 rounded-lg flex flex-col gap-2 border-primary',
            {
                'bg-elevation-dark': !isPending,
                'bg-[#FBCE0412]': isPending
            }
        )}>
            <div className='flex items-center justify-between'>
                <div className='flex items-center justify-center gap-2'>
                    <div className={clsx('w-10 h-10 flex items-center justify-center py-2.5 px-3 rounded-lg', {
                        'bg-[#FFFFFF14]': !isPending,
                        'bg-[#FBCE0414]': isPending
                    })}>
                        {isPending ? <RotateIcon width={'24'} height={'24'} className='flex-shrink-0'/> :
                            <HeaderProfileIcon width={'24'} height={'24'} className='flex-shrink-0'/>}
                    </div>
                    <h3 className={clsx('font-gilroy font-bold text-[14px] leading-[18px]', {
                        'text-white': !isPending,
                        'text-primary': isPending,
                    })}>{isPending ? 'KYC Pending' : 'KYC'}</h3>
                </div>
                {!isPending && (
                    <Button className='w-[99px]' onClick={handleVerifyClick} variant={ButtonVariantEnum.Primary}
                            size={ButtonSizeEnum.Medium}>
                        Start
                    </Button>
                )}
            </div>
            <p className={clsx('font-gilroy font-semibold text-[14px] leading-[18px] ', {
                'text-[#FFFFFFCC]': !isPending,
                'text-primary': isPending
            })}>
                Hey there! Before you make a withdrawal, we’d love to get to know you a bit better. Could you share some
                info with us?
            </p>
        </div>
    );
};

export default KycRequiredSection;
