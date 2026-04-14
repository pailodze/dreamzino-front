import { baseFetch } from "@/lib/base-fetch";
import {
  IFiatWithdrawalRequest,
  IFiatWithdrawal,
} from "@/types/fiat-withdraw";

class FiatWithdrawService {
  public async requestWithdrawal(data: IFiatWithdrawalRequest) {
    return await baseFetch<IFiatWithdrawal>("fiat/withdrawals", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async getWithdrawals() {
    return await baseFetch<IFiatWithdrawal[]>("fiat/withdrawals");
  }
}

export const fiatWithdrawService = new FiatWithdrawService();
