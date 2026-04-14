import {IBase} from "@/types/base";
import {ICryptoCurrency} from "@/types/crypto-currency";
import {TransactionTypeEnum} from "@/types/enums/transaction-type";
import {TransactionStatusEnum} from "@/types/enums/transaction-status";
import {ITransactionProgress} from "@/types/transaction-progress-interface";

export interface ITransactionDetails extends IBase {
  cryptoCurrency: ICryptoCurrency;
  transactionType: TransactionTypeEnum;
  amount: number;
  transactionStatus: TransactionStatusEnum;
  orderId: string;
  txId: string;
  createdAt: string;
  progresses: ITransactionProgress[];
}
