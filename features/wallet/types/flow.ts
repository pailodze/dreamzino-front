export type WalletTab = "deposit" | "withdraw";

export type FlowStep =
  | "method-list"
  | "method-form"
  | "preview"
  | "success"
  | "pending"
  | "error"
  | "unverified";

export type MethodType = "card" | "crypto" | "ewallet" | "bank";

export type FormField =
  | "addressInput"
  | "amountInput"
  | "tagInput";

export interface CardDraft {
  number: string;
  expiry: string;
  cvv: string;
  holder: string;
}

export interface BillingDraft {
  street: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
}

export const EMPTY_CARD_DRAFT: CardDraft = {
  number: "",
  expiry: "",
  cvv: "",
  holder: "",
};

export const EMPTY_BILLING_DRAFT: BillingDraft = {
  street: "",
  city: "",
  state: "",
  postcode: "",
  country: "",
};
