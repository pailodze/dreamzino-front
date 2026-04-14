import Button from "@/components/ui/button/Button";
import {ButtonSizeEnum} from "@/components/ui/button/types/enums/button-size.enum";
import {formatCurrency} from "@/lib/format-currency";
import {ButtonVariantEnum} from "@/components/ui/button/types/enums/button-variant.enum";
import {FC, useState} from "react";
import {cancelTransaction} from "@/features/profile/actions";
import {formatNumber} from "@/lib/format-number";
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