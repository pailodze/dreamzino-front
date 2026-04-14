import { IBase } from "@/shared/types/interfaces/base.interface";
import { ICryptoCurrency } from "@/shared/types/interfaces/crypto-currency.interface";
import { TransactionTypeEnum } from "@/shared/types/enums/transaction-type.enum";
import { TransactionStatusEnum } from "@/shared/types/enums/transaction-status.enum";

export interface ITransaction extends IBase {
  createdAt: string;
  cryptoCurrency: ICryptoCurrency;
  transactionType: TransactionTypeEnum;
  amount: number;
  transactionStatus: TransactionStatusEnum;
  orderId: string;
  usdEquivalent: number;
}
