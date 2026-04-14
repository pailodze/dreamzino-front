"use client";

import {IDialogProps} from "@/shared/types/interfaces/dialog-props.interface";
import {FC, useEffect, useRef} from "react";
import Dialog from "../../Dialogs/Dialog";
import Drawer from "../../Drawers/Drawer";
import CryptosSection from "../components/CryptosSection/CryptosSection";
import {useWallet} from "../hooks/use-wallet-hook/use-wallet-hook";
import WithdrawContent from "../modules/Withdraw/WithdrawContent/WithdrawContent";
import KycRequiredSection from "./components/KycRequiredSection/KycRequiredSection";
import useSWR, {mutate} from "swr";
import {baseFetch} from "@/shared/api/base/base-fetch";
import {IKycStatus} from "@/shared/components/Dialogs/KycVerificationDialog/types/interfaces/kyc-status.interface";
import {IUser} from "@/shared/types/interfaces/user.interface";
import clsx from "clsx";
import {TransactionTypeEnum} from "@/shared/types/enums/transaction-type.enum";
import {TransactionStatusEnum} from "@/shared/types/enums/transaction-status.enum";
import {ITransaction} from "@/shared/types/interfaces/transaction.interface";
import WithdrawTransactionCard
    from "@/shared/components/Wallet/WithdrawDialog/components/WithdrawTransactionCard/WithdrawTransactionCard";
import {Skeleton} from "@heroui/skeleton";
import {Link} from "@/i18n/navigation";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {useViewport} from "@/shared/hooks/use-viewport-hook";
import {gtag} from "@/shared/services/analytics.service";
import {amp} from "@/shared/services/analytics-v2.service";
import useWalletStore from "@/shared/stores/wallet.store";

const WithdrawDialog: FC<IDialogProps> = (props) => {
    useWallet();
    const { close } = useDialog();
    const { isMobile } = useViewport();
    const { selectedCryptoName } = useWalletStore();
    const hasTrackedWithdrawInitiated = useRef(false);

    // Track withdraw_initiated when dialog opens
    useEffect(() => {
        if (props.isOpen && !hasTrackedWithdrawInitiated.current) {
            hasTrackedWithdrawInitiated.current = true;
            const eventData = {
                currency: selectedCryptoName || 'unknown',
                method: 'crypto',
            };
            gtag.capture('withdraw_initiated', eventData);
            amp.capture('withdraw_initiated', eventData);
        }
        if (!props.isOpen) {
            hasTrackedWithdrawInitiated.current = false;
        }
    }, [props.isOpen, selectedCryptoName]);

    const {data: userData} = useSWR<{ data: IUser }>(
        "auth/user",
        baseFetch
    );

    const {data: kycStatus} = useSWR<{ data: IKycStatus }>(
        "user/kyc",
        baseFetch
    );

    const isKycVerified = kycStatus?.data?.verified ?? false;

    const pendingTransactionsKey = isKycVerified
        ? `user/transactions?transactionType=${TransactionTypeEnum.Withdrawal}&transactionStatus=${TransactionStatusEnum.Pending}&size=3`
        : null;

    const {
        data: pendingWithdrawalTransactions,
        isLoading: isLoadingTransactions,
        mutate: mutatePendingTransactions
    } = useSWR(pendingTransactionsKey, baseFetch<ITransaction[], true>);

    const handleCancelTransaction = (cryptoShortName: string) => {
        mutatePendingTransactions();
        mutate(`user/withdrawable-funds/${cryptoShortName}`);
    };

    const hasPendingCrypto = pendingWithdrawalTransactions?.data && pendingWithdrawalTransactions.data.length > 0;

    const content = (
        <div className="flex flex-col gap-4">
            {!isKycVerified && (
                <>
                    <KycRequiredSection
                        dialogId={props.id}
                        status={kycStatus?.data?.status}
                    />
                    <div className="h-[1px] w-full bg-[#FFFFFF26]"/>
                </>
            )}
            <div className={clsx(
                "flex flex-col gap-4",
                !isKycVerified && "opacity-50 pointer-events-none"
            )}>
                <CryptosSection/>
                <WithdrawContent/>
            </div>
            {isKycVerified && isLoadingTransactions && (
                <>
                    <div className='h-[1px] bg-icon-secondary w-full'/>
                    <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-lg h-[76px] w-full"/>
                </>
            )}
            {hasPendingCrypto && (
                <>
                    <div className='h-[1px] bg-icon-secondary w-full'/>
                    <div className='flex flex-col items-center gap-3'>
                        <div className='flex flex-col gap-2 w-full'>
                            {pendingWithdrawalTransactions?.data?.map((transaction) => (
                                <WithdrawTransactionCard
                                    key={`crypto-${transaction.id}`}
                                    cryptoShortName={transaction.cryptoCurrency.shortName}
                                    usdEquivalent={transaction.usdEquivalent}
                                    amount={transaction.amount}
                                    digitsInfo={transaction.cryptoCurrency.digitsInfo}
                                    transactionId={transaction.id}
                                    onCancel={handleCancelTransaction}
                                />
                            ))}
                        </div>
                        {pendingWithdrawalTransactions?.hasNext && <Link
                            onClick={() => close(props.id)}
                            href={`/profile/transactions?transactionStatus=${TransactionStatusEnum.Pending}&transactionType=${TransactionTypeEnum.Withdrawal}`}
                            className='font-gilroy font-semibold text-[14px] leading-[20px] text-text-secondary'>See All Pending
                            Withdrawals</Link>
                        }
                    </div>
                </>
            )}
        </div>
    );

    if (isMobile) {
        return (
            <Drawer
                placement="bottom"
                size="full"
                title="Wallet"
                classNames={{
                    wrapper: 'h-full'
                }}
                id={props.id}
                isOpen={props.isOpen}
            >
                {content}
            </Drawer>
        );
    }

    return (
        <Dialog
            size="xl"
            className="max-w-[429px]"
            title="Wallet"
            classNames={{body: '!gap-2'}}
            id={props.id}
            isOpen={props.isOpen}
        >
            {content}
        </Dialog>
    );
}

export default WithdrawDialog;