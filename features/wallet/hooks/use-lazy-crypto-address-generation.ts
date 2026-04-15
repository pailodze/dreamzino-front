"use client";
import { useEffect, useMemo, useState } from "react";
import { userService } from "@/features/profile/services/user";
import useSWR from "swr";
import useWalletStore from "@/features/wallet/stores/wallet";
import { baseFetch } from "@/lib/base-fetch";
import { IBalance } from "@/types/balance";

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
