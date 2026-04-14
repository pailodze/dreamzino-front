export interface IFiatWithdrawalRequest {
  savedCardId: number;
  amount: number;
  currency?: string;
}

export interface IFiatWithdrawal {
  id: number;
  amount: number;
  currency?: string;
  status: string;
  cardLastFour: string;
  cardBrand: string;
  declineReason?: string;
  createdAt: string;
}
