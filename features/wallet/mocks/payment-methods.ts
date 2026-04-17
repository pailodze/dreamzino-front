import type { PaymentMethod } from "../types/payment-method";
import { PaymentMethodId } from "../types/payment-method-id";

export const MOCK_PAYMENT_METHODS: PaymentMethod[] = [
  { id: PaymentMethodId.Visa, type: "card", label: "Visa", iconUrl: "/icons/wallet/visa.svg", brandColor: "#244aff", minAmount: 10, maxAmount: 5000, feePct: 0, depositEnabled: true, withdrawEnabled: true },
  { id: PaymentMethodId.Mastercard, type: "card", label: "Mastercard", iconUrl: "/icons/wallet/mastercard.svg", brandColor: "#ed0006", minAmount: 10, maxAmount: 5000, feePct: 0, depositEnabled: true, withdrawEnabled: true },
  { id: PaymentMethodId.OpenBanking, type: "bank", label: "Open Banking", iconUrl: "/icons/wallet/open-banking.svg", brandColor: "#00c07d", minAmount: 10, maxAmount: 5000, feePct: 0, depositEnabled: true, withdrawEnabled: true },
  { id: PaymentMethodId.Crypto, type: "crypto", label: "Crypto", iconUrl: "/icons/wallet/crypto.svg", brandColor: "#eaba35", minAmount: 10, maxAmount: 5000, feePct: 0, depositEnabled: true, withdrawEnabled: true },
  { id: PaymentMethodId.ApplePay, type: "ewallet", label: "Apple Pay", iconUrl: "/icons/wallet/apple-pay.svg", brandColor: "#007aff", minAmount: 10, maxAmount: 3000, feePct: 0, depositEnabled: true, withdrawEnabled: false },
  { id: PaymentMethodId.GooglePay, type: "ewallet", label: "Google Pay", iconUrl: "/icons/wallet/google-pay.svg", brandColor: "#007aff", minAmount: 10, maxAmount: 3000, feePct: 0, depositEnabled: true, withdrawEnabled: false },
  { id: PaymentMethodId.Amex, type: "card", label: "American Express", iconUrl: "/icons/wallet/amex.svg", brandColor: "#007aff", minAmount: 10, maxAmount: 5000, feePct: 0, depositEnabled: true, withdrawEnabled: true },
  { id: PaymentMethodId.EloPay, type: "ewallet", label: "Elo Pay", iconUrl: "/icons/wallet/elo-pay.svg", brandColor: "#ec412a", minAmount: 10, maxAmount: 3000, feePct: 0, depositEnabled: true, withdrawEnabled: false },
];

export const getMethodsForTab = (tab: "deposit" | "withdraw"): PaymentMethod[] =>
  MOCK_PAYMENT_METHODS.filter((m) => (tab === "deposit" ? m.depositEnabled : m.withdrawEnabled));
