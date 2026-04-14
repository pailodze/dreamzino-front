import { IBase } from "@/types/base";
import { ICryptoCurrency } from "@/types/crypto-currency";
import { TransactionTypeEnum } from "@/types/enums/transaction-type";
import { TransactionStatusEnum } from "@/types/enums/transaction-status";

export interface ITransaction extends IBase {
  createdAt: string;
  cryptoCurrency: ICryptoCurrency;
  transactionType: TransactionTypeEnum;
  amount: number;
  transactionStatus: TransactionStatusEnum;
  orderId: string;
  usdEquivalent: number;
}
