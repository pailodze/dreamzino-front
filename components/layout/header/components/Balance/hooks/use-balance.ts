"use client";
import { IBalance } from "@/types/balance";
import { useMemo, useState } from "react";
import { ISelectedBalance } from "@/components/layout/header/components/Balance/types/interfaces/selected-balance";
import { CryptoNamesEnum } from "@/types/enums/crypto-names";
import { STORAGE_KEYS } from "@/config";

export const useBalance = (
  balances: IBalance[],
  activeBalanceName: CryptoNamesEnum,
) => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [shouldHideZeroBalances, setShouldHideZeroBalances] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEYS.HideZeroBalances) === "true";
  });
  const [selectedBalanceName, setSelectedBalanceName] =
    useState(activeBalanceName);

  const onSearchValueChange = (value: string) => {
    setSearch(value);
  };

  const onHideZeroBalanceToggleValueChange = (value: boolean) => {
    setShouldHideZeroBalances(value);
    localStorage.setItem(STORAGE_KEYS.HideZeroBalances, String(value));
  };

  const selectedBalance: ISelectedBalance = useMemo(() => {
    const balance = balances.find(
      (balance) => balance.name === selectedBalanceName,
    );

    if (!balance) {
      throw new Error("Balance not found");
    }

    return {
      amount: balance?.balance,
      digitsInfo: balance?.digitsInfo,
      name: balance?.name,
    };
  }, [balances, selectedBalanceName]);

  const filteredBalances = useMemo(() => {
    let clonedBalances = [...balances];

    if (shouldHideZeroBalances) {
      clonedBalances = balances.filter((balance) => balance.balance > 0);
    }

    if (search) {
      clonedBalances = balances.filter((balance) =>
        balance.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return clonedBalances;
  }, [balances, search, shouldHideZeroBalances]);

  return {
    search,
    isOpen,
    setIsOpen,
    selectedBalanceName,
    selectedBalance,
    filteredBalances,
    onSearchValueChange,
    setSelectedBalanceName,
    shouldHideZeroBalances,
    onHideZeroBalanceToggleValueChange,
  };
};
