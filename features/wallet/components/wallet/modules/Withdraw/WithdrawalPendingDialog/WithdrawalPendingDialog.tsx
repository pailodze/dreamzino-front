"use client";

import {FC} from "react";
import Dialog from "@/features/dialogs/components/dialogs/Dialog";
import {IDialogProps} from "@/types/dialog-props";
import Button from "@/components/ui/button/Button";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import useWithdrawFormStore from "@/features/wallet/stores/withdraw-form";
import useWalletStore from "@/features/wallet/stores/wallet";
import RotateIcon from "@/components/ui/icons/RotateIcon";
import FieldGroup from "./components/FieldGroup";
import {formatNumber} from "@/lib/format-number";

const WithdrawalPendingDialog: FC<IDialogProps> = (props) => {
    const {close} = useDialog();
    const {address, amount, resetForm} = useWithdrawFormStore();
    const {getSelectedCrypto, getSelectedNetwork} = useWalletStore();

    const crypto = getSelectedCrypto();
    const network = getSelectedNetwork();

    const handleClose = () => {
        close(props.id);
        resetForm();
    };

    if (!crypto || !network) {
        return null;
    }

    const feeAmount = network.feeAmount;

    const formattedAmount = `${formatNumber(amount, crypto.digitsInfo)} ${crypto.shortName}`;
    const formattedFee = `${formatNumber(feeAmount, crypto.digitsInfo)} ${crypto.shortName}`;

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title="Withdraw"
            classNames={{body: "!gap-2", base: '!max-w-[343px]'}}
        >
            <div className="flex flex-col gap-6">
                <div className='flex flex-col items-center gap-4 relative'>
                    <div className='absolute w-full h-[223px] flex justify-center -top-[81px]'>
                        <div className='w-[223px] h-[223px] bg-primary/10 blur-[43px]'></div>
                    </div>
                    <div className='w-[68px] h-[68px] bg-primary/10 flex items-center justify-center rounded-full'>
                        <RotateIcon/>
                    </div>
                    <div className='flex flex-col items-center gap-1'>
                        <h2 className='font-gilroy font-semibold text-[16px] leading-[20px] text-white'>Withdrawal Pending</h2>
                        <p className='font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFFCC]'>Please allow us to process your transaction</p>
                    </div>
                </div>
                <div className='h-[1px] w-full bg-[#FFFFFF26]'></div>
                <div className='flex flex-col gap-2'>
                    <FieldGroup label="Status" value="Pending" />
                    <FieldGroup label="Amount" value={formattedAmount} />
                    <FieldGroup label="Fee" value={formattedFee} />
                    <FieldGroup
                        label="To Wallet"
                        value={address}
                        valueClassName="underline underline-offset-4 text-[#5B79FF]"
                    />
                </div>
                <Button
                    variant={ButtonVariantEnum.Primary}
                    size={ButtonSizeEnum.Large}
                    onClick={handleClose}
                    fullWidth
                >
                    Done
                </Button>
            </div>
        </Dialog>
    );
};

export default WithdrawalPendingDialog;
