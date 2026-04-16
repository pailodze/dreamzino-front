export interface IRequestWithdrawForm {
  address: string;
  amount: number;
  tag?: string;
  cryptoName: string;
  cryptoNetworkName: string;
}
