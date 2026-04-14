"use client";

import {FC} from "react";
import Dialog from "@/shared/components/Dialogs/Dialog";
import {IDialogProps} from "@/shared/types/interfaces/dialog-props.interface";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import {formatNumber} from "@/shared/helpers/format-number";
import {formatCurrency} from "@/shared/helpers/format-currency";
import useWithdrawFormStore from "@/shared/stores/withdraw-form.store";
import useWalletStore from "@/shared/stores/wallet.store";

interface PreviewWithdrawDialogProps extends IDialogProps {
    onConfirm: () => Promise<boolean>;
}

interface FieldGroupProps {
    title: string;
    value: string;
    valueClassName?: string;
}

interface CryptoFieldGroupProps {
    title: string;
    cryptoAmount: string;
    cryptoName: string;
    usdEquivalent: string;
}

const FieldGroup: FC<FieldGroupProps> = ({title, value, valueClassName}) => (
    <div className="flex flex-col">
        <h3 className="font-gilroy font-medium text-[12px] leading-[20px] text-[#FFFFFFCC]">
            {title}
        </h3>
        <h4 className={`font-gilroy font-semibold text-[14px] leading-[20px] text-white ${valueClassName ?? ""}`}>
            {value}
        </h4>
    </div>
);

const CryptoFieldGroup: FC<CryptoFieldGroupProps> = ({title, cryptoAmount, cryptoName, usdEquivalent}) => (
    <div className="flex flex-col">
        <h3 className="font-gilroy font-medium text-[12px] leading-[20px] text-[#FFFFFFCC]">
            {title}
        </h3>
        <div className="flex items-center gap-2">
            <span className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">
                {cryptoAmount} {cryptoName}
            </span>
            <span
                className="flex items-center gap-1 font-gilroy font-medium text-[14px] leading-[18px] text-[#FFFFFFCC]">
                <span>~</span>
                <span>{usdEquivalent}</span>
            </span>
        </div>
    </div>
);

const PreviewWithdrawDialog: FC<PreviewWithdrawDialogProps> = (props) => {
    const {close, open} = useDialog();
    const {address, amount} = useWithdrawFormStore();
    const {getSelectedCrypto, getSelectedNetwork} = useWalletStore();

    const crypto = getSelectedCrypto();
    const network = getSelectedNetwork();

    const handleBack = () => {
        close(props.id);
        setTimeout(() => {
            open(DialogsEnum.WithdrawDialog, {});
        }, 350);
    };

    const handleConfirm = async () => {
        const success = await props.onConfirm();
        close(props.id);
        if (success) {
            setTimeout(() => {
                open(DialogsEnum.WithdrawalPendingDialog, {});
            }, 350);
        }
    };

    if (!crypto || !network) {
        return null;
    }

    const feeAmount = network.feeAmount;
    const feeUsdEquivalent = feeAmount * crypto.usdEquivalent;
    const amountUsdEquivalent = amount * crypto.usdEquivalent;

    return (
        <Dialog
            id={props.id}
            isOpen={props.isOpen}
            title="Withdraw"
            classNames={{body: "!gap-4"}}
        >
            <div className="flex flex-col gap-6">
                <div className='flex flex-col gap-1 bg-elevation-dark rounded-lg p-3'>
                    <h2 className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">
                        Preview Transaction
                    </h2>
                    <FieldGroup
                        title="Coin Network"
                        value={network.title}
                    />
                    <CryptoFieldGroup
                        title="Withdrawal Fee"
                        cryptoAmount={formatNumber(feeAmount, crypto.digitsInfo)}
                        cryptoName={crypto.shortName}
                        usdEquivalent={formatCurrency(feeUsdEquivalent)}
                    />
                    <CryptoFieldGroup
                        title="Amount"
                        cryptoAmount={formatNumber(amount, crypto.digitsInfo)}
                        cryptoName={crypto.shortName}
                        usdEquivalent={formatCurrency(amountUsdEquivalent)}
                    />
                    <FieldGroup
                        title="To Wallet"
                        value={address}
                        valueClassName="!text-[#5B79FF] underline underline-offset-[20%] decoration-solid decoration-4"
                    />
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        variant={ButtonVariantEnum.Secondary}
                        size={ButtonSizeEnum.Large}
                        onClick={handleBack}
                        fullWidth
                    >
                        Back
                    </Button>
                    <Button
                        variant={ButtonVariantEnum.Primary}
                        size={ButtonSizeEnum.Large}
                        onClick={handleConfirm}
                        fullWidth
                    >
                        Continue
                    </Button>
                </div>
            </div>
        </Dialog>
    );
};

export default PreviewWithdrawDialog;
