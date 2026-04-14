import {baseFetch} from "@/shared/api/base/base-fetch";
import {ITransaction} from "@/shared/types/interfaces/transaction.interface";
import queryString from "query-string";
import {ITransactionDetails} from "@/shared/types/interfaces/transaction-details";

class TransactionsService {
  public async getTransactions({
                                 page = 0,
                                 size = 20,
                                 transactionType = "",
                                 cryptoCurrencyId = "",
                                 dateFrom = "",
                                 dateTo = "",
                                 transactionStatus = "",
                               }) {
    const queryParams = queryString.stringify({
      page,
      size,
      transactionType,
      cryptoCurrencyId,
      dateFrom,
      dateTo,
      transactionStatus,
    })


    return await baseFetch<ITransaction[], true>(
      `user/transactions?${queryParams}`,
    );
  }

  public async cancelTransaction(transactionId: number) {
    return await baseFetch<void>(`user/transactions/${transactionId}/cancel`, {
      method: "POST",
    });
  }

  public async getTransactionByOrderId(orderId: string) {
    return await baseFetch<ITransactionDetails>(`user/transactions/${orderId}`);
  }
}

export const transactionsService = new TransactionsService();
