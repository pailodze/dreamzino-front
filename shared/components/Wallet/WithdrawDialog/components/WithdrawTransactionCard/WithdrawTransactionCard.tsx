import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {formatCurrency} from "@/shared/helpers/format-currency";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {FC, useState} from "react";
import {cancelTransaction} from "@/shared/actions/user.actions";
import {formatNumber} from "@/shared/helpers/format-number";
import {addToast} from "@heroui/toast";

interface Props {
    cryptoShortName: string;
    usdEquivalent: number;
    amount: number;
    digitsInfo: string;
    transactionId: number;
    onCancel?: (cryptoShortName: string) => void;
}

const WithdrawTransactionCard: FC<Props> = ({cryptoShortName, usdEquivalent, amount, digitsInfo, transactionId, onCancel}) => {
    const [isLoading, setIsLoading] = useState(false);

    const onClick = async () => {
        setIsLoading(true);
        const res = await cancelTransaction(transactionId);
        setIsLoading(false);

        if (res.ok) {
            onCancel?.(cryptoShortName);
        } else {
            addToast({
                title: 'Something Went Wrong',
                color: 'danger',
            })
        }
    }

    return (
        <div className='bg-elevation-dark rounded-lg p-4 flex items-center justify-between'>
            <div className='flex flex-col gap-1 text-primary font-gilroy'>
                <div className='flex items-center gap-1 '>
                    <div className='w-1.5 h-1.5 rounded-full bg-primary'></div>
                    <span
                        className='font-semibold text-[14px] leading-[18px]'>{formatCurrency(usdEquivalent)}</span>
                </div>
                <span className='font-medium text-[12px] leading-[16px]'>
                                {formatNumber(amount, digitsInfo)} {cryptoShortName}
                            </span>
            </div>
            <Button onClick={onClick} isLoading={isLoading} variant={ButtonVariantEnum.Secondary}
                    size={ButtonSizeEnum.Medium}>Cancel
                Withdrawal</Button>
        </div>
    )
}

export default WithdrawTransactionCard;