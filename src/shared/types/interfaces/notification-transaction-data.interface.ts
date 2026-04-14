export interface INotificationTransactionDataInterface extends Record<string, number | string>{
  amount: number;
  cryptoCurrencyName: string;
  orderId: string;
  transactionStatus: string;

}
