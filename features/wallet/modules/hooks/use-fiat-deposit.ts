"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { addToast } from "@heroui/toast";
import { fiatDepositService } from "@/features/wallet/services/fiat-deposit";
import {
  IFiatDepositRequest,
  ISavedCard,
  IFiatCurrencyConfig,
} from "@/types/fiat-deposit";
import { usePraxisGate } from "@/features/kyc/hooks/use-praxis-gate";

export interface IFiatDepositForm {
  amount: number;
  cardNumber: string;
  cardHolder: string;
  cardExpiryMonth: string;
  cardExpiryYear: string;
  cardCvv: string;
  billingStreet1: string;
  billingCity: string;
  billingState: string;
  billingPostcode: string;
  billingCountry: string;
}

function detectPaymentBrand(cardNumber: string): string {
  if (cardNumber.startsWith("4")) return "VISA";
  if (cardNumber.startsWith("5")) return "MASTER";
  if (cardNumber.startsWith("3")) return "AMEX";
  return "VISA";
}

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

export const useFiatDeposit = (currency: string = "USD") => {
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [is3dsProcessing, setIs3dsProcessing] = useState(false);
  const [mifinityToken, setMifinityToken] = useState<string | null>(null);
  const [klymeUuid, setKlymeUuid] = useState<string | null>(null);
  const [klymeWidgetUrl, setKlymeWidgetUrl] = useState<string | null>(null);
  const [savedCards, setSavedCards] = useState<ISavedCard[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [saveCard, setSaveCard] = useState(false);
  const [currencyConfig, setCurrencyConfig] = useState<IFiatCurrencyConfig>(DEFAULT_CONFIG);

  const symbol = currencyConfig.symbol;
  const minDeposit = currencyConfig.minDeposit;
  const maxDeposit = currencyConfig.maxDeposit;
  const isPraxis = currencyConfig.gateway === "PRAXIS";
  const isMifinity = currencyConfig.gateway === "MIFINITY";
  const isHutch = currencyConfig.gateway === "HUTCH";
  const isKlyme = currencyConfig.gateway === "KLYME";
  const isRillpay = currencyConfig.gateway === "RILLPAY";

  const praxisGate = usePraxisGate({
    enabled: isPraxis && !selectedCardId,
    containers: {
      card_number: "#secure-card-number",
      card_holder: "#secure-card-holder",
      exp: "#secure-exp",
      cvv: "#secure-cvv",
    },
  });

  const newCardSchema = useMemo(() => yup.object({
    amount: yup
      .number()
      .required("Amount is required")
      .min(minDeposit, `Minimum deposit is ${symbol}${minDeposit}`)
      .max(maxDeposit, `Maximum deposit is ${symbol}${maxDeposit.toLocaleString()}`),
    cardNumber: yup
      .string()
      .required("Card number is required")
      .matches(/^\d{13,19}$/, "Enter a valid card number"),
    cardHolder: yup
      .string()
      .required("Cardholder name is required")
      .min(2, "Name is too short"),
    cardExpiryMonth: yup
      .string()
      .required("Expiry month is required")
      .matches(/^(0[1-9]|1[0-2])$/, "Invalid month (01-12)"),
    cardExpiryYear: yup
      .string()
      .required("Expiry year is required")
      .matches(/^\d{4}$/, "Invalid year"),
    cardCvv: yup
      .string()
      .required("CVV is required")
      .matches(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
    billingStreet1: yup.string().required("Street address is required"),
    billingCity: yup.string().required("City is required"),
    billingState: yup.string().required("State is required"),
    billingPostcode: yup.string().required("Postal code is required"),
    billingCountry: yup.string().required("Country is required"),
  }), [minDeposit, maxDeposit, symbol]);

  const amountOnlySchema = useMemo(() => yup.object({
    amount: yup
      .number()
      .required("Amount is required")
      .min(minDeposit, `Minimum deposit is ${symbol}${minDeposit}`)
      .max(maxDeposit, `Maximum deposit is ${symbol}${maxDeposit.toLocaleString()}`),
    cardNumber: yup.string().default(""),
    cardHolder: yup.string().default(""),
    cardExpiryMonth: yup.string().default(""),
    cardExpiryYear: yup.string().default(""),
    cardCvv: yup.string().default(""),
    billingStreet1: yup.string().default(""),
    billingCity: yup.string().default(""),
    billingState: yup.string().default(""),
    billingPostcode: yup.string().default(""),
    billingCountry: yup.string().default(""),
  }), [minDeposit, maxDeposit, symbol]);

  const savedCardSchema = useMemo(() => yup.object({
    amount: yup
      .number()
      .required("Amount is required")
      .min(minDeposit, `Minimum deposit is ${symbol}${minDeposit}`)
      .max(maxDeposit, `Maximum deposit is ${symbol}${maxDeposit.toLocaleString()}`),
    cardNumber: yup.string().default(""),
    cardHolder: yup.string().default(""),
    cardExpiryMonth: yup.string().default(""),
    cardExpiryYear: yup.string().default(""),
    cardCvv: yup.string().default(""),
    billingStreet1: yup.string().required("Street address is required"),
    billingCity: yup.string().required("City is required"),
    billingState: yup.string().required("State is required"),
    billingPostcode: yup.string().required("Postal code is required"),
    billingCountry: yup.string().required("Country is required"),
  }), [minDeposit, maxDeposit, symbol]);

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<IFiatDepositForm>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: yupResolver((isHutch || isMifinity || isKlyme || isRillpay ? amountOnlySchema : selectedCardId ? savedCardSchema : newCardSchema) as any),
    mode: "onChange",
    defaultValues: {
      amount: 0,
      cardNumber: "",
      cardHolder: "",
      cardExpiryMonth: "",
      cardExpiryYear: "",
      cardCvv: "",
      billingStreet1: "",
      billingCity: "",
      billingState: "",
      billingPostcode: "",
      billingCountry: "",
    },
  });

  const amount = watch("amount");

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
      // Silently fail — user can still use new card
    }
  }, []);

  // Filter saved cards by the current provider's gateway
  const filteredSavedCards = useMemo(() => {
    if (!currencyConfig.gateway) return savedCards;
    return savedCards.filter((c) => !c.gateway || c.gateway === currencyConfig.gateway);
  }, [savedCards, currencyConfig.gateway]);

  const supportsCardSaving = currencyConfig.supportsCardSaving;
  const supportsCardVerification = currencyConfig.supportsCardVerification;

  useEffect(() => {
    fetchConfig();
    fetchSavedCards();
  }, [fetchConfig, fetchSavedCards]);

  const handleSelectCard = (cardId: number | null) => {
    setSelectedCardId(cardId);
    if (cardId !== null) {
      setSaveCard(false);
    }
  };

  const handleDeleteCard = async (cardId: number) => {
    try {
      await fiatDepositService.deleteSavedCard(cardId);
      setSavedCards((prev) => prev.filter((c) => c.id !== cardId));
      if (selectedCardId === cardId) {
        setSelectedCardId(null);
      }
      addToast({ title: "Card removed", color: "success" });
    } catch {
      addToast({ title: "Failed to remove card", color: "danger" });
    }
  };

  const submitDeposit = async (values: IFiatDepositForm) => {
    setIsLoading(true);

    try {
      let request: IFiatDepositRequest;

      if (isHutch) {
        // Hutch: get payment URL → redirect user to Hutch's payment page
        const res = await fiatDepositService.getHutchPaymentUrl(values.amount, currency);
        if (!res.ok || !res.data?.paymentUrl) {
          addToast({ title: "Failed to initialize payment. Please try again.", color: "danger" });
          setIsLoading(false);
          return;
        }
        window.open(res.data.paymentUrl, "_blank");
        setIs3dsProcessing(true);
        addToast({
          title: "Complete your bank transfer in the new tab",
          color: "warning",
        });
        setIsLoading(false);
        return;
      } else if (isKlyme) {
        // Klyme: get payment UUID → render widget
        const res = await fiatDepositService.getKlymePaymentUuid(values.amount, currency);
        if (!res.ok || !res.data?.uuid) {
          addToast({ title: "Failed to initialize payment. Please try again.", color: "danger" });
          setIsLoading(false);
          return;
        }
        setKlymeUuid(res.data.uuid);
        setKlymeWidgetUrl(res.data.widgetUrl);
        setIsLoading(false);
        return;
      } else if (isRillpay) {
        // Rillpay: get payment URL → redirect to on-ramp page
        const res = await fiatDepositService.getRillpayPaymentUrl(values.amount, currency);
        if (!res.ok || !res.data?.paymentUrl) {
          addToast({ title: "Failed to initialize payment. Please try again.", color: "danger" });
          setIsLoading(false);
          return;
        }
        window.open(res.data.paymentUrl, "_blank");
        setIs3dsProcessing(true);
        addToast({
          title: "Complete your bank transfer in the new tab",
          color: "warning",
        });
        setIsLoading(false);
        return;
      } else if (isMifinity) {
        // Mifinity: get init token → frontend renders widget iframe
        const res = await fiatDepositService.getMifinityInitToken(values.amount, currency);
        if (!res.ok || !res.data?.token) {
          addToast({ title: "Failed to initialize payment. Please try again.", color: "danger" });
          setIsLoading(false);
          return;
        }
        setMifinityToken(res.data.token);
        setIsLoading(false);
        return;
      } else if (selectedCardId) {
        request = {
          amount: values.amount,
          savedCardId: selectedCardId,
          billingStreet1: values.billingStreet1,
          billingCity: values.billingCity,
          billingState: values.billingState,
          billingPostcode: values.billingPostcode,
          billingCountry: values.billingCountry,
          currency,
        };
      } else if (isPraxis) {
        // Praxis: tokenize card via PraxisGate SDK first
        const hpfToken = await praxisGate.tokenizeCard();
        if (!hpfToken) {
          addToast({ title: "Card tokenization failed. Please try again.", color: "danger" });
          setIsLoading(false);
          return;
        }
        request = {
          amount: values.amount,
          hpfToken,
          saveCard: saveCard || undefined,
          billingStreet1: values.billingStreet1,
          billingCity: values.billingCity,
          billingState: values.billingState,
          billingPostcode: values.billingPostcode,
          billingCountry: values.billingCountry,
          currency,
        };
      } else {
        // Other gateways: send raw card data
        request = {
          ...values,
          paymentBrand: detectPaymentBrand(values.cardNumber),
          saveCard: saveCard || undefined,
          currency,
        };
      }

      const res = await fiatDepositService.initiateDeposit(request);

      if (!res.ok || !res.data) {
        addToast({
          title: "Payment failed. Please try again.",
          color: "danger",
        });
        return;
      }

      const data = res.data;

      if (data.status === "SUCCESS") {
        addToast({
          title: `Deposit of ${symbol}${data.amount} successful!`,
          color: "success",
        });
        reset();
        setSelectedCardId(null);
        setSaveCard(false);
        // Refresh saved cards in case a new one was saved
        fetchSavedCards();
      } else if (data.status === "REDIRECT") {
        setIs3dsProcessing(true);
        if (data.redirectHtml) {
          const win = window.open("", "_blank");
          if (win) {
            win.document.write(data.redirectHtml);
            win.document.close();
          }
        } else if (data.redirectUrl) {
          window.open(data.redirectUrl, "_blank");
        }
        addToast({
          title: "Please complete card verification in the new tab",
          color: "warning",
        });
      } else {
        addToast({
          title: data.errorDescription || "Payment was declined",
          color: "danger",
        });
      }
    } catch (error) {
      addToast({
        title: "Network error. Please try again.",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCard = async (values: IFiatDepositForm) => {
    setIsVerifying(true);
    try {
      const res = await fiatDepositService.verifyCard({
        paymentBrand: detectPaymentBrand(values.cardNumber),
        cardNumber: values.cardNumber,
        cardHolder: values.cardHolder,
        cardExpiryMonth: values.cardExpiryMonth,
        cardExpiryYear: values.cardExpiryYear,
        cardCvv: values.cardCvv,
        billingStreet1: values.billingStreet1,
        billingCity: values.billingCity,
        billingState: values.billingState,
        billingPostcode: values.billingPostcode,
        billingCountry: values.billingCountry,
      });

      if (!res.ok || !res.data) {
        addToast({ title: "Card verification failed", color: "danger" });
        return;
      }

      const data = res.data;

      if (data.status === "SUCCESS") {
        addToast({ title: "Card added successfully!", color: "success" });
        reset();
        fetchSavedCards();
      } else if (data.status === "REDIRECT") {
        setIs3dsProcessing(true);
        if (data.redirectUrl) {
          window.open(data.redirectUrl, "_blank");
        }
        addToast({
          title: "Please complete card verification in the new tab",
          color: "warning",
        });
      } else {
        addToast({
          title: data.errorDescription || "Card verification failed",
          color: "danger",
        });
      }
    } catch {
      addToast({ title: "Network error. Please try again.", color: "danger" });
    } finally {
      setIsVerifying(false);
    }
  };

  const setAmount = (value: number) => {
    setValue("amount", value, { shouldValidate: true });
  };

  return {
    control,
    setValue,
    amount,
    isValid,
    isLoading,
    isVerifying,
    is3dsProcessing,
    setIs3dsProcessing,
    setAmount,
    savedCards: filteredSavedCards,
    selectedCardId,
    saveCard: supportsCardSaving ? saveCard : false,
    setSaveCard,
    handleSelectCard,
    handleDeleteCard,
    handleAddCard: handleSubmit(handleAddCard),
    onSubmit: handleSubmit(submitDeposit),
    currencyConfig,
    supportsCardSaving,
    supportsCardVerification,
    isPraxis,
    praxisGate,
    isMifinity,
    mifinityToken,
    isHutch,
    isKlyme,
    klymeUuid,
    klymeWidgetUrl,
    isRillpay,
  };
};
