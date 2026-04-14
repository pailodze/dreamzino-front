"use client";
import { useEffect, useState } from "react";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";
import { ICryptoNetworks } from "@/shared/types/interfaces/crypto-networks.interface";
import useWalletStore from "@/shared/stores/wallet.store";
import { useLazyCryptoAddressGenerationHook } from "@/shared/components/Wallet/hooks/use-wallet-hook/use-lazy-crypto-address-generation-hook";

export const useBuyCrypto = () => {
  const [currency, setCurrency] = useState("");
  const [selectedAddress, setSelectedAddress] = useState("");
  const [walletAddressTag, setWalletAddressTag] = useState("");
  const [isBuying, setIsBuying] = useState(false);
  const [buyCryptoUrl, setBuyCryptoUrl] = useState("");

  const {
    getSelectedCrypto,
    selectedCryptoName,
    getUserNetworkCryptosMap,
    getUserCryptoNetworksMap,
  } = useWalletStore();
  const { isGeneratingCryptoCurrency } = useLazyCryptoAddressGenerationHook();

  const userCryptoNetworksMap = getUserCryptoNetworksMap();
  const crypto = getSelectedCrypto();

  useEffect(() => {
    if (!crypto) return;
    const userNetworks = userCryptoNetworksMap.get(selectedCryptoName);
    if (!userNetworks) return;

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

    setCurrency(buyNowCryptoMap[selectedCryptoName]);
    const userCryptoAddressInfo = getUserNetworkCryptosMap().get(
      userNetworks[0]?.name,
    ) ?? { destinationTag: "Not Found" };

    if (
      selectedCryptoName === CryptoNamesEnum.Ripple &&
      userCryptoAddressInfo.destinationTag
    ) {
      setWalletAddressTag(userCryptoAddressInfo.destinationTag);
    } else {
      setWalletAddressTag("");
    }

    setSelectedAddress(
      getCryptoNetworkAddress(userNetworks, crypto.name) ?? "",
    );
  }, [getSelectedCrypto, selectedCryptoName, userCryptoNetworksMap, crypto, getUserNetworkCryptosMap]);

  useEffect(() => {
    setIsBuying(false);
    setBuyCryptoUrl("");
  }, [selectedCryptoName]);

  const getCryptoNetworkAddress = (
    networks: ICryptoNetworks[],
    cryptoName?: string,
  ) => {
    if (networks.length === 1) {
      return networks[0].address;
    }
    const searchForNetwork = cryptoName === "USDC" ? "ETH" : "TRON";
    return networks.find((network) => network.name === searchForNetwork)
      ?.address;
  };

  const onClick = () => {
    setIsBuying(true);
    const currencies = "*";
    // if (walletAddressTag) {
    //   setBuyCryptoUrl(
    //     `https://widget.changelly.com?from=${currencies}&to=${crypto}&amount=150&address=${selectedAddress}&payment_id=${walletAddressTag}&fromDefault=usd&toDefault=${currency}&merchant_id=JwkdinWH7fsV-Gp1&v=3&type=no-rev-share&color=5f41ff&headerId=1&logo=visible&buyButtonTextId=2&readOnlyDestinationAddress=true`,
    //   );
    // } else {
    //   setBuyCryptoUrl(
    //     `https://widget.changelly.com?from=${currencies}&to=${crypto}&amount=150&address=${selectedAddress}&fromDefault=usd&toDefault=${currency}&merchant_id=JwkdinWH7fsV-Gp1&payment_id=&v=3&type=no-rev-share&color=5f41ff&headerId=1&logo=visible&buyButtonTextId=2`,
    //   );
    // }
  };

  return {
    isBuying,
    onClick,
    buyCryptoUrl,
    isLoading: isGeneratingCryptoCurrency,
  };
};
