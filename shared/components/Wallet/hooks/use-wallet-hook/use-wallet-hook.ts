"use client";
import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import useWalletStore from "@/shared/stores/wallet.store";
import useWithdrawFormStore from "@/shared/stores/withdraw-form.store";
import { IBalance } from "@/shared/types/interfaces/balance.interface";
import { IData } from "@/shared/api/types/interfaces/data.interface";
import { userService } from "@/shared/services/user.service";

export const useWallet = () => {

  const {
    setBalances,
    setCryptos,
    cryptos,
    selectedCryptoName,
    setSelectedCryptoName,
    setSelectedCryptoNetworkName,
    setCryptoNetworks,
  } = useWalletStore();
  const withdrawFormStore = useWithdrawFormStore();
  const { data: balancesRes } = useSWR("user/balances", baseFetch<IBalance[]>);
  const { data: cryptoNetworks } = useSWR(
    "dictionary/crypto-currency-networks",
    baseFetch<Omit<IBalance, "balance">[]>,
  );
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    userService.getMe().then((res) => {
      setIsInitialized(true);
      // Restore crypto from withdraw form store if available, otherwise use user's active crypto
      const storedCryptoName = withdrawFormStore.cryptoName;
      if (storedCryptoName) {
        setSelectedCryptoName(storedCryptoName);
      } else {
        setSelectedCryptoName(res.data.activeCryptoCurrency);
      }
    });
  }, [])

  const handleSuccessDataRetrieve = useCallback(
    <T>(res: IData<T> | undefined, setter: (data: T) => void) => {
      if (res && res.data) {
        setter(res.data);
      }
    },
    [],
  );

  const onChange = useCallback(
    (index?: number) => {
      const isSearchingWithIndex = typeof index !== "undefined";

      const crypto = isSearchingWithIndex
        ? cryptos[index]
        : cryptos.find((crypto) => crypto.name === selectedCryptoName);
      if (!crypto) return;

      setSelectedCryptoName(crypto.name);
      setCryptoNetworks(crypto.cryptoNetworks);

      // Restore network from withdraw form store if available and valid for this crypto
      const storedNetworkName = withdrawFormStore.networkName;
      const isStoredNetworkValid = storedNetworkName &&
        crypto.cryptoNetworks.some(n => n.name === storedNetworkName);

      if (isStoredNetworkValid) {
        setSelectedCryptoNetworkName(storedNetworkName);
      } else if (crypto.cryptoNetworks.length > 0) {
        setSelectedCryptoNetworkName(crypto.cryptoNetworks[0].name);
      }
    },
    [
      cryptos,
      selectedCryptoName,
      setCryptoNetworks,
      setSelectedCryptoName,
      setSelectedCryptoNetworkName,
      withdrawFormStore.networkName,
    ],
  );

  useEffect(() => {
    handleSuccessDataRetrieve(balancesRes, setBalances);
  }, [balancesRes, handleSuccessDataRetrieve, setBalances]);

  useEffect(() => {
    handleSuccessDataRetrieve(cryptoNetworks, setCryptos);
  }, [cryptoNetworks, handleSuccessDataRetrieve, onChange, setCryptos]);

  useEffect(() => {
    if (isInitialized && selectedCryptoName) {
      const cryptoIndex = cryptos.findIndex(
        (crypto) => crypto.name === selectedCryptoName,
      );
      onChange(cryptoIndex);
    }
  }, [isInitialized, selectedCryptoName, onChange, cryptos]);

  return {}
};
