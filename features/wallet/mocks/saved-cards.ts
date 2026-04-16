import type { ISavedCard } from "../types/crypto";

export const MOCK_SAVED_CARDS: ISavedCard[] = [
  { id: "card-1", brand: "Visa", lastFour: "4242", expiryMonth: "12", expiryYear: "27", iconUrl: "/icons/wallet/visa.svg" },
  { id: "card-2", brand: "Mastercard", lastFour: "8888", expiryMonth: "06", expiryYear: "26", iconUrl: "/icons/wallet/mastercard.svg" },
];
