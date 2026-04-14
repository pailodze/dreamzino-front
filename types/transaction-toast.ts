import { TransactionStatusEnum } from "@/types/enums/transaction-status";

export interface ITransactionToast {
  transactionStatus: TransactionStatusEnum;
  amount: number;
  digitsInfo: string;
  cryptoCurrencyName: string;
  orderId: string;
  onClose?: () => void
}
