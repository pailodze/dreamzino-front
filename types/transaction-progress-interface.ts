import {TransactionProgressEnum} from "@/types/enums/transaction-progress";

export interface ITransactionProgress {
  status: TransactionProgressEnum,
  title: string,
  message: string,
  updatedAt: string
}
