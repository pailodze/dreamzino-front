import {TransactionProgressEnum} from "@/shared/types/enums/transaction-progress.enum";

export interface ITransactionProgress {
  status: TransactionProgressEnum,
  title: string,
  message: string,
  updatedAt: string
}
