import {IBase} from "@/shared/types/interfaces/base.interface";
import {ICryptoCurrency} from "@/shared/types/interfaces/crypto-currency.interface";
import {TransactionTypeEnum} from "@/shared/types/enums/transaction-type.enum";
import {TransactionStatusEnum} from "@/shared/types/enums/transaction-status.enum";
import {ITransactionProgress} from "@/shared/types/interfaces/transaction-progress";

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
