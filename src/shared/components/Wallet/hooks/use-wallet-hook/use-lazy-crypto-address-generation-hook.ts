"use client";
import { useEffect, useMemo, useState } from "react";
import { userService } from "@/shared/services/user.service";
import useSWR from "swr";
import useWalletStore from "@/shared/stores/wallet.store";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IBalance } from "@/shared/types/interfaces/balance.interface";

export const useLazyCryptoAddressGenerationHook = () => {
  const { selectedCryptoNetworkName, selectedCryptoName } = useWalletStore();
  const { data: balancesRes, mutate } = useSWR("user/balances", baseFetch<IBalance[]>);
  const balances = balancesRes?.data ?? [];

  const cryptoNetworksMap = useMemo(() => {
    const map = new Map<string, { address: string; destinationTag?: string }>();
    for (const balance of balances) {
      for (const network of balance.cryptoNetworks) {
        map.set(network.name, {
          address: network.address,
          destinationTag: network?.tag,
        });
      }
    }
    return map;
  }, [balances]);

  const [isGeneratingCryptoCurrency, setIsGeneratingCryptoCurrency] =
    useState(false);

  useEffect(() => {
    if (isGeneratingCryptoCurrency) return;
    if (!selectedCryptoName) return;
    if (!selectedCryptoNetworkName) return;
    if (cryptoNetworksMap.has(selectedCryptoNetworkName)) return;

    setIsGeneratingCryptoCurrency(true);
    userService
      .generateCryptoNetworkAddress(selectedCryptoNetworkName)
      .then(() => mutate())
      .finally(() => setIsGeneratingCryptoCurrency(false));
  }, [
    cryptoNetworksMap,
    selectedCryptoNetworkName,
    selectedCryptoName,
    isGeneratingCryptoCurrency,
    mutate,
  ]);

  return { isGeneratingCryptoCurrency };
};
