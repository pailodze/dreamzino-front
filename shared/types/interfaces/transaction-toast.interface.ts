import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";

export interface ITransactionToast {
  transactionStatus: TransactionStatusEnum;
  amount: number;
  digitsInfo: string;
  cryptoCurrencyName: string;
  orderId: string;
  onClose?: () => void
}
