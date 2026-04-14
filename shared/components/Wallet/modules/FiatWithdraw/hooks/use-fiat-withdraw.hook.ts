"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addToast } from "@heroui/toast";
import { fiatWithdrawService } from "@/shared/services/fiat-withdraw.service";
import { fiatDepositService } from "@/shared/services/fiat-deposit.service";
import { ISavedCard, IFiatCurrencyConfig } from "@/shared/types/interfaces/fiat-deposit.interface";
import { IFiatWithdrawal } from "@/shared/types/interfaces/fiat-withdraw.interface";

export const AMOUNT_PRESETS = [20, 50, 100, 250, 500];

const DEFAULT_CONFIG: IFiatCurrencyConfig = {
  code: "USD",
  symbol: "$",
  minDeposit: 10,
  maxDeposit: 5000,
  minWithdrawal: 20,
  maxWithdrawal: 2000,
  gateway: "QASHPAY",
  supportsCardSaving: true,
  supportsCardVerification: true,
  supportsWithdrawal: false,
};

export const useFiatWithdraw = (currency: string = "USD") => {
  const [isLoading, setIsLoading] = useState(false);
  const [savedCards, setSavedCards] = useState<ISavedCard[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [withdrawals, setWithdrawals] = useState<IFiatWithdrawal[]>([]);
  const [currencyConfig, setCurrencyConfig] = useState<IFiatCurrencyConfig>(DEFAULT_CONFIG);

  const symbol = currencyConfig.symbol;
  const minAmount = currencyConfig.minWithdrawal;
  const maxAmount = currencyConfig.maxWithdrawal;

  const fetchConfig = useCallback(async () => {
    try {
      const res = await fiatDepositService.getFiatConfig();
      if (res.ok && res.data) {
        const config = res.data.currencies.find((c) => c.code === currency);
        if (config) {
          setCurrencyConfig(config);
        }
      }
    } catch {
      // Use defaults
    }
  }, [currency]);

  const fetchSavedCards = useCallback(async () => {
    try {
      const res = await fiatDepositService.getSavedCards();
      if (res.ok && res.data) {
        setSavedCards(res.data);
      }
    } catch {
      // Silently fail
    }
  }, []);

  const fetchWithdrawals = useCallback(async () => {
    try {
      const res = await fiatWithdrawService.getWithdrawals();
      if (res.ok && res.data) {
        setWithdrawals(res.data);
      }
    } catch {
      // Silently fail
    }
  }, []);

  useEffect(() => {
    fetchConfig();
    fetchSavedCards();
    fetchWithdrawals();
  }, [fetchConfig, fetchSavedCards, fetchWithdrawals]);

  const isValid =
    selectedCardId !== null && amount >= minAmount && amount <= maxAmount;

  const handleSubmit = async () => {
    if (!isValid || !selectedCardId) return;

    setIsLoading(true);
    try {
      const res = await fiatWithdrawService.requestWithdrawal({
        savedCardId: selectedCardId,
        amount,
        currency,
      });

      if (res.ok) {
        addToast({
          title: `Withdrawal of ${symbol}${amount.toFixed(2)} requested`,
          color: "success",
        });
        setAmount(0);
        setSelectedCardId(null);
        fetchWithdrawals();
      } else {
        addToast({
          title:
            (res as { message?: string }).message ||
            "Withdrawal request failed. Please try again.",
          color: "danger",
        });
      }
    } catch {
      addToast({
        title: "Network error. Please try again.",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const supportsWithdrawal = currencyConfig.supportsWithdrawal;

  return {
    isLoading,
    savedCards,
    selectedCardId,
    setSelectedCardId,
    amount,
    setAmount,
    withdrawals,
    isValid: supportsWithdrawal && isValid,
    handleSubmit,
    currencyConfig,
    symbol,
    minAmount,
    maxAmount,
    supportsWithdrawal,
  };
};
