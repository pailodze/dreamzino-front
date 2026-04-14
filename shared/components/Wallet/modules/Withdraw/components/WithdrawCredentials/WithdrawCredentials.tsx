import {Control, FieldValues, UseFormSetValue} from "react-hook-form";
import NetworkDropdown from "@/shared/components/Wallet/components/NetworkDropdown/NetworkDropdown";
import useWalletStore from "@/shared/stores/wallet.store";
import {CryptoNamesEnum} from "@/shared/types/enums/crypto-names.enum";
import Input from "@/shared/components/Input/Input";
import {formatNumber} from "@/shared/helpers/format-number";
import {IUserWithdrawalFunds} from "@/shared/types/interfaces/user-withdrawal-funds.interface";
import {formatCurrency} from "@/shared/helpers/format-currency";
import {addToast} from "@heroui/toast";
import PercentageButton from "./components/PercentageButton/PercentageButton";
import {useMemo} from "react";
import {useDialog} from "@/shared/hooks/use-dialog/use-dialog.hook";
import {DialogsEnum} from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";

interface Props<T extends FieldValues> {
    control: Control<T>;
    withdrawalFunds?: IUserWithdrawalFunds;
    setValue: UseFormSetValue<T>;
}

const WithdrawCredentials = <T extends FieldValues>(props: Props<T>) => {
    const {selectedCryptoName, getSelectedCrypto, selectedCryptoNetworkName, cryptoNetworks } = useWalletStore();
    const { open } = useDialog();
    const isRippleSelected = selectedCryptoName === CryptoNamesEnum.Ripple;

    const selectedNetwork = useMemo(() => cryptoNetworks.find((network) => network.name === selectedCryptoNetworkName), [selectedCryptoNetworkName]);
    const minWithdrawalAmount = useMemo(() => selectedNetwork?.minWithdrawalAmount, [selectedNetwork]);
    const selectedCrypto = getSelectedCrypto();
    const digitsInfo = selectedCrypto?.digitsInfo;

    const handleAmountClick = (percentage: number) => {
        if (!props.withdrawalFunds || !minWithdrawalAmount) return;

        const isAvailableFundsLessThanMinimumWithdrawAmount =
            props.withdrawalFunds.availableFunds < minWithdrawalAmount;

        if (isAvailableFundsLessThanMinimumWithdrawAmount) {
            addToast({
                title: "Insufficient Funds",
                color: "danger",
            });
            return;
        }

        let amount: number;

        switch (percentage) {
            case 0:
                amount = minWithdrawalAmount;
                break;
            case 25:
                amount = props.withdrawalFunds.availableFunds * 0.25;
                break;
            case 50:
                amount = props.withdrawalFunds.availableFunds * 0.5;
                break;
            case 100:
                amount = props.withdrawalFunds.availableFunds;
                break;
            default:
                amount = 0;
        }

        props.setValue("amount" as any, amount, { shouldValidate: true });
    };


    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-6 lg:gap-4">
                <NetworkDropdown/>
                <Input control={props.control} size="md" label="Withdraw Address" name={"address"}/>
                {isRippleSelected && (
                    <Input control={props.control} size="md" label="Destination Tag" name={"tag"}/>
                )}
            </div>
            <div className="flex flex-col gap-1">
                <Input
                    control={props.control}
                    type="number"
                    name="amount"
                    size="md"
                    label="Withdraw Amount"
                    inputWrapperClassName="!rounded-[6px] !px-4 !py-2.5"
                    labelEndContent={
                        <div
                            className="flex items-center justify-center gap-1 font-gilroy text-[12px] leading-[18px] font-medium text-white">
                            <span>Min:</span>
                            <span
                                className="text-white">{formatNumber(Number(minWithdrawalAmount), selectedCrypto?.digitsInfo)} {selectedCryptoName}</span>
                        </div>
                    }
                />
                <div className="flex items-center gap-1">
                    
                    <PercentageButton label="Min" onPress={() => handleAmountClick(0)}/>
                    <PercentageButton label="25%" onPress={() => handleAmountClick(25)}/>
                    <PercentageButton label="50%" onPress={() => handleAmountClick(50)}/>
                    <PercentageButton label="Max" onPress={() => handleAmountClick(100)}/>
                </div>
            </div>
            <div>
                {props.withdrawalFunds && selectedCrypto ? (
                    <div className="flex items-center justify-between font-gilroy font-medium text-[12px] leading-[16px]">
                        <span className="text-white/60">
                            Available <span className="text-primary">{formatNumber(props.withdrawalFunds.availableFunds, digitsInfo)} {selectedCryptoName}</span>
                            {" "}~ {formatCurrency(selectedCrypto?.usdEquivalent * props.withdrawalFunds.availableFunds)}
                        </span>
                        {props.withdrawalFunds.lockedFunds > 0 && (
                            <button
                                type="button"
                                onClick={(e) => { e.preventDefault(); open(DialogsEnum.LockedFundsDialog, { cryptoName: selectedCryptoName }); }}
                                className="text-white/60 hover:text-white/80 transition-colors cursor-pointer"
                            >
                                Locked <span className="text-[#F85F5D] underline">{formatNumber(props.withdrawalFunds.lockedFunds, digitsInfo)} {selectedCryptoName}</span>
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="w-48 h-[16px] rounded bg-elevation-dark animate-pulse" />
                )}
            </div>
        </div>
    );
};

export default WithdrawCredentials;
