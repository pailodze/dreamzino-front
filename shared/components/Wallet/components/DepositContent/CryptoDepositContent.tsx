import {useMemo} from "react";
import useSWR from "swr";
import {useTranslations} from "next-intl";
import QrCode from "@/shared/components/Wallet/modules/Deposit/QrCode/QrCode";
import NetworkDropdown from "@/shared/components/Wallet/components/NetworkDropdown/NetworkDropdown";
import useWalletStore from "@/shared/stores/wallet.store";
import {
    useLazyCryptoAddressGenerationHook
} from "@/shared/components/Wallet/hooks/use-wallet-hook/use-lazy-crypto-address-generation-hook";
import DepositAddressInput from "@/shared/components/Wallet/modules/Deposit/DepositAddressInput/DepositAddressInput";
import {copyString} from "@/shared/helpers/copy-string";
import {CryptoNamesEnum} from "@/shared/types/enums/crypto-names.enum";
import WarningIcon from "@/shared/components/Icons/WarningIcon";
import CopyIcon from "@/shared/components/Icons/CopyIcon";
import BuyCryptoIcon from "@/shared/components/Icons/BuyCryptoIcon";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import {ButtonVariantEnum} from "@/shared/components/Button/types/enums/button-variant.enum";
import {baseFetch} from "@/shared/api/base/base-fetch";
import {IBalance} from "@/shared/types/interfaces/balance.interface";

const CryptoDepositContent = () => {
    const t = useTranslations();
    const {
        selectedCryptoNetworkName,
        selectedCryptoName,
        getSelectedNetwork,
    } = useWalletStore();
    const { isGeneratingCryptoCurrency } = useLazyCryptoAddressGenerationHook();
    const { data: balancesRes } = useSWR("user/balances", baseFetch<IBalance[]>);
    const balances = balancesRes?.data ?? [];

    const {destinationTag, address} = useMemo(() => {
        for (const balance of balances) {
            for (const network of balance.cryptoNetworks) {
                if (network.name === selectedCryptoNetworkName) {
                    return { address: network.address, destinationTag: network.tag ?? "" };
                }
            }
        }
        return {
            address: isGeneratingCryptoCurrency ? "Generating address..." : "Can not retrieve address",
            destinationTag: ""
        };
    }, [balances, selectedCryptoNetworkName, isGeneratingCryptoCurrency]);

    const isRippleSelected = selectedCryptoName === CryptoNamesEnum.Ripple;

    const buyCryptoUrl = useMemo(() => {
        const buyNowCryptoMap: { [key: string]: string } = {
            TRX: "trx",
            USDT: "usdtrx",
            Bitcoin: "btc",
            Ethereum: "eth",
            USDC: "usdc",
            Litecoin: "ltc",
            Dogecoin: "doge",
            Ripple: "xrp",
            POL: "pol",
            Solana: "sol",
            "Bitcoin Cash": "bch",
        };

        const currency = buyNowCryptoMap[selectedCryptoName] || "";
        const currencies = "*";
        const selectedAddress = address;

        if (isRippleSelected && destinationTag) {
            return `https://widget.changelly.com?from=${currencies}&to=${currency}&amount=150&address=${selectedAddress}&payment_id=${destinationTag}&fromDefault=usd&toDefault=${currency}&v=3&type=no-rev-share&color=5f41ff&headerId=1&logo=visible&buyButtonTextId=2&readOnlyDestinationAddress=true`;
        } else {
            return `https://widget.changelly.com?from=${currencies}&to=${currency}&amount=150&address=${selectedAddress}&fromDefault=usd&toDefault=${currency}&payment_id=&v=3&type=no-rev-share&color=5f41ff&headerId=1&logo=visible&buyButtonTextId=2`;
        }
    }, [selectedCryptoName, address, destinationTag, isRippleSelected]);

    const handleBuyClick = () => {
        window.open(buyCryptoUrl, '_blank');
    };

    return (
        <div className="flex flex-col h-full justify-between">
            <div className="flex flex-col items-center gap-4 w-full">
                <NetworkDropdown/>
                <div className="flex flex-col gap-4 p-4 bg-elevation-dark w-full rounded-[8px]">
                    <div className="flex items-center gap-4">
                        <QrCode/>
                        <div className="flex flex-col gap-2 py-2 px-3 rounded-[8px] bg-primary/10">
                            <WarningIcon/>
                            <span className="font-gilroy font-semibold text-[12px] leading-[16px] text-primary">
                                {t.has(`wallet.depositWarnings.${selectedCryptoName}_${selectedCryptoNetworkName}`)
                                    ? t(`wallet.depositWarnings.${selectedCryptoName}_${selectedCryptoNetworkName}`)
                                    : t("wallet.depositWarnings.default")}
                            </span>
                        </div>
                    </div>
                    <DepositAddressInput/>
                    {isRippleSelected &&
                        getSelectedNetwork() &&
                        destinationTag && (
                            <div className="flex flex-col gap-1">
                                <span className="font-gilroy font-semibold text-[14px] leading-[20px] text-white">Destination Tag</span>
                                <div
                                    className="flex items-center justify-between gap-3 py-2.5 px-3 bg-elevation min-h-[44px] rounded-[8px]">
                                    <div className="w-[252px] truncate h-fit">
                    <span
                        className="font-gilroy font-medium text-[12px] md:text-[14px] leading-[18px] text-[#ffffffcc]">
                      {destinationTag}
                    </span>
                                    </div>
                                    <div className="cursor-pointer" onClick={() => copyString(destinationTag)}>
                                        <CopyIcon width="24" height="24" className="w-6 h-6 flex-shrink-0"/>
                                    </div>
                                </div>
                            </div>
                        )}
                </div>
                <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center gap-2 w-full">
                        <div className="w-full h-[1px] bg-[#FFFFFF] opacity-50"></div>
                        <span className="font-gilroy font-semibold text-[12px] leading-[16px]">or</span>
                        <div className="w-full h-[1px] bg-[#FFFFFF] opacity-50"></div>
                    </div>
                    <div className="rounded-[8px] p-4 bg-elevation-dark flex items-center justify-between gap-3">
                        <div className="flex flex-col gap-2 min-w-0">
                            <div className="flex items-center gap-2">
                                <div
                                    className="flex items-center justify-center rounded-[8px] w-10 h-10 bg-[#FFFFFF14] p-2 flex-shrink-0">
                                    <BuyCryptoIcon/>
                                </div>
                                <span
                                    className="font-gilroy font-bold text-[14px] leading-[18px] text-white">Buy Crypto</span>
                            </div>
                            <span className="font-gilroy font-semibold text-[12px] leading-[16px] text-[#FFFFFF80] w-full">
                                Buy Crypto Instantly - Credit/Debit Card Accepted
                            </span>
                        </div>
                        <Button isDisabled={true} className="flex-shrink-0 opacity-50" variant={ButtonVariantEnum.Primary} size={ButtonSizeEnum.Medium} onClick={handleBuyClick}>Buy</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CryptoDepositContent;
