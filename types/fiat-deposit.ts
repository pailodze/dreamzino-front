export interface IFiatCurrencyConfig {
  code: string;
  symbol: string;
  minDeposit: number;
  maxDeposit: number;
  minWithdrawal: number;
  maxWithdrawal: number;
  gateway: string;
  supportsCardSaving: boolean;
  supportsCardVerification: boolean;
  supportsWithdrawal: boolean;
}

export interface IFiatDepositRequest {
  amount: number;
  currency?: string;
  paymentBrand?: string;
  cardNumber?: string;
  cardHolder?: string;
  cardExpiryMonth?: string;
  cardExpiryYear?: string;
  cardCvv?: string;
  billingStreet1?: string;
  billingCity?: string;
  billingState?: string;
  billingPostcode?: string;
  billingCountry?: string;
  saveCard?: boolean;
  savedCardId?: number;
  hpfToken?: string;
}

export interface IFiatDepositResponse {
  status: "SUCCESS" | "REDIRECT" | "FAILED";
  orderId: string;
  amount: number;
  redirectUrl?: string;
  redirectMethod?: string;
  redirectParameters?: { name: string; value: string }[];
  redirectHtml?: string;
  errorCode?: string;
  errorDescription?: string;
}

export interface ICardVerificationRequest {
  paymentBrand?: string;
  cardNumber?: string;
  cardHolder?: string;
  cardExpiryMonth?: string;
  cardExpiryYear?: string;
  cardCvv?: string;
  billingStreet1?: string;
  billingCity?: string;
  billingState?: string;
  billingPostcode?: string;
  billingCountry?: string;
}

export interface ISavedCard {
  id: number;
  cardBrand: string;
  cardLastFour: string;
  cardHolder: string;
  cardExpiryMonth: string;
  cardExpiryYear: string;
  gateway: string;
}

export interface IFiatDepositHistory {
  id: number;
  amount: number;
  currency: string;
  status: string;
  cardBrand: string;
  cardLastFour: string;
  createdAt: string;
}
