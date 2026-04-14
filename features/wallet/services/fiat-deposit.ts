import { baseFetch } from "@/lib/base-fetch";
import {
  IFiatDepositRequest,
  IFiatDepositResponse,
  IFiatDepositHistory,
  ISavedCard,
  ICardVerificationRequest,
  IFiatCurrencyConfig,
} from "@/types/fiat-deposit";
import { IHpfSession } from "@/types/hpf-session";
import { IMifinityInitToken } from "@/types/mifinity-init-token";
import { IHutchPaymentUrl } from "@/types/hutch-payment-url";
import { IKlymePaymentUuid } from "@/types/klyme-payment-uuid";
import { IRillpayPaymentUrl } from "@/types/rillpay-payment-url";

class FiatDepositService {
  public async initiateDeposit(data: IFiatDepositRequest) {
    return await baseFetch<IFiatDepositResponse>("fiat/deposits/initiate", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async handleCallback(resourcePath: string) {
    return await baseFetch<IFiatDepositResponse>(
      `fiat/deposits/callback?resourcePath=${encodeURIComponent(resourcePath)}`,
    );
  }

  public async getSavedCards() {
    return await baseFetch<ISavedCard[]>("fiat/deposits/saved-cards");
  }

  public async deleteSavedCard(cardId: number) {
    return await baseFetch<void>(`fiat/deposits/saved-cards/${cardId}`, {
      method: "DELETE",
    });
  }

  public async verifyCard(data: ICardVerificationRequest) {
    return await baseFetch<IFiatDepositResponse>("fiat/deposits/verify-card", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async getDepositHistory() {
    return await baseFetch<IFiatDepositHistory[]>("fiat/deposits/history");
  }

  public async getFiatConfig() {
    return await baseFetch<{ currencies: IFiatCurrencyConfig[] }>(
      "fiat/deposits/config",
    );
  }

  public async getHpfSession() {
    return await baseFetch<IHpfSession>(
      "fiat/deposits/praxis/hpf-session",
    );
  }

  public async getMifinityInitToken(amount: number, currency: string = "USD") {
    return await baseFetch<IMifinityInitToken>(
      `fiat/deposits/mifinity/init-token?amount=${amount}&currency=${currency}`,
    );
  }

  public async getHutchPaymentUrl(amount: number, currency: string = "EUR") {
    return await baseFetch<IHutchPaymentUrl>(
      `fiat/deposits/hutch/payment-url?amount=${amount}&currency=${currency}`,
    );
  }

  public async getKlymePaymentUuid(amount: number, currency: string = "EUR") {
    return await baseFetch<IKlymePaymentUuid>(
      `fiat/deposits/klyme/payment-uuid?amount=${amount}&currency=${currency}`,
    );
  }

  public async getRillpayPaymentUrl(amount: number, currency: string = "EUR") {
    return await baseFetch<IRillpayPaymentUrl>(
      `fiat/deposits/rillpay/payment-url?amount=${amount}&currency=${currency}`,
    );
  }
}

export const fiatDepositService = new FiatDepositService();
