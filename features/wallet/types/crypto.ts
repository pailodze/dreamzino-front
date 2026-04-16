export interface ICrypto {
  slug: string;
  name: string;
  shortName: string;
  iconUrl: string;
}

export interface INetwork {
  id: string;
  name: string;
  cryptoSlug: string;
  feeAmount: number;
  minWithdrawAmount: number;
  depositAddress: string;
  depositTag?: string;
}

export interface ISavedCard {
  id: string;
  brand: string;
  lastFour: string;
  expiryMonth: string;
  expiryYear: string;
  iconUrl: string;
}

export interface IFiatCurrency {
  code: string;
  symbol: string;
  minDeposit: number;
  maxDeposit: number;
  minWithdraw: number;
  maxWithdraw: number;
}
