import {baseFetch} from "@/lib/base-fetch";
import {ILoginResponse} from "@/types/login-response";
import {ITokens} from "@/types/tokens";
import {IUser} from "@/types/user";
import {IVipLevel} from "@/types/vip-level";
import {IBalance} from "@/types/balance";
import {IBetHistory} from "@/types/bet-history";
import {IWager} from "@/types/wager";
import {IUserWager} from "@/types/user-wager";
import {IUserAffiliate} from "@/types/user-affiliate";
import {IUserReferral} from "@/types/user-referral";
import {IUserSession} from "@/types/user-session";
import {ITotp} from "@/types/totp";
import {IUserBonus} from "@/types/user-bonus";
import {IBonusClaimByType} from "@/types/bonus-claim-by-type";
import {IUserBonusStatistic} from "@/types/user-bonus-statistic";
import {IActiveBonus} from "@/types/active-bonus";
import {IUserDepositOffer} from "@/types/user-deposit-offer";
import {IDailySlotsWager} from "@/types/daily-slots-wager";
import {IWheelSpinWin} from "@/types/wheel-spin-win";
import {IUserWithdrawalFunds} from "@/types/user-withdrawal-funds";
import {
  IRequestWithdrawForm
} from "@/features/wallet/components/wallet/hooks/use-wallet-hook/use-withdraw-hook";
import {generateUUID} from "@/lib/generate-uuid";
import {setCookie} from "cookies-next";
import {AFFILIATE_PARAM_KEYS} from "@/features/affiliate/affiliate-provider/constants/affiliate-keys";
import {getCookie} from "cookies-next/client";
import dayjs from "dayjs";

import {WagerStatusEnum} from "@/types/enums/wager-status";
import {WagerTypeEnum} from "@/types/enums/wager-type";
import {OAuthEnum} from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/enums/oauth.enum";
import {
  OAuthPayloadMap
} from "@/features/auth/components/auth/BaseAuthDialog/components/OAuthProvidersList/types/oauth-payload-map.type";
import { IUserFreespin } from "@/types/user-freespin";
import { IWheelFreespinHistory } from "@/types/wheel-freespin-history";
import { DateFilterEnum } from "@/types/enums/date-filter";
import { ISelfValidateResponse } from "@/types/self-validate-response";
import { IKycStatus } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-status.interface";
import { IKycIdCardPayload } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-id-card-payload.interface";
import { IKycPassportPayload } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-passport-payload.interface";
import { ISonioSessionResponse } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/sonio-session-response.interface";
import { IUserGamesStatus } from "@/types/user-games-status";
import {IChangePasswordForm} from "@/types/change-password-form";
import {ITicketStatus} from "@/types/ticket-status";
import {IVerificationRewardStep} from "@/types/verification-reward-step";
import {IJourney} from "@/types/journey";

class UserService {
  public async login(data: {
    username: string;
    password: string;
    totpCode?: string;
  }) {
    return await baseFetch<ILoginResponse>("auth", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async register(data: unknown) {
    return await baseFetch<ITokens>("registration", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async logout() {
    return await baseFetch<void>("user/logout", {
      method: "POST",
    });
  }

  public async getMe() {
    const res = await baseFetch<IUser>(`auth/user`);

    return res;
  }

  public async getUserLevel() {
    return await baseFetch<IVipLevel>("user/level");
  }

  public async getBalances() {
    return await baseFetch<IBalance[]>("user/balances");
  }

  public async generateCryptoNetworkAddress(
    cryptoNetworkName: string,
    signal?: AbortSignal,
  ) {
    return await baseFetch<void>("user/crypto-networks/generate", {
      method: "POST",
      signal,
      body: JSON.stringify({cryptoNetworkName}),
    });
  }

  public async setActiveCryptoCurrency(activeCryptoCurrencyName: string) {
    return await baseFetch<void>(`user/crypto-currencies/set-as-active`, {
      method: "POST",
      body: JSON.stringify({
        cryptoCurrencyName: activeCryptoCurrencyName,
      }),
    });
  }

  public async resendEmail() {
    return await baseFetch<void>(
      "user-profile/email/resend-confirmation-code",
      {
        method: "POST",
        body: JSON.stringify({}),
      },
    );
  }

  public async changePassword(data: IChangePasswordForm) {
    return await baseFetch<void>("user-profile/password", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async getUserBetHistory(data: {
    size: number;
    dateFrom?: string;
    currencyName?: string;
  }) {
    const {size, dateFrom, currencyName} = data;
    const queryParams = new URLSearchParams();

    queryParams.append("page", "0");

    if (size) {
      queryParams.append("size", String(size));
    }

    if (dateFrom) {
      queryParams.append("dateFrom", String(dateFrom));
    }

    if (currencyName) {
      queryParams.append("currencyName", currencyName);
    }

    return await baseFetch<IBetHistory[], true>(
      `user/bets/history?${queryParams.toString()}`,
    );
  }

  public async getUserWagers(data: {
    size?: number;
    status?: WagerStatusEnum;
    type?: WagerTypeEnum;
    cryptoCurrencyId?: number;
  }) {
    const queryParams = new URLSearchParams();

    Object.entries(data).forEach(([key, value]) => {
      if (value) {
        queryParams.append(key, String(value));
      }
    });

    return await baseFetch<IWager[], true>(
      `user/wagers?${queryParams.toString()}`,
    );
  }

  public async getUserWagerById(id: number) {
    return await baseFetch<IUserWager>(`user/wagers/${id}`);
  }

  public async getUserAffiliateStats() {
    return await baseFetch<IUserAffiliate>("user/affiliate");
  }

  public async setUserReferralCode(referralCode: string) {
    return await baseFetch<void>("user/affiliate/referral-code", {
      method: "PUT",
      body: JSON.stringify({
        referralCode,
      }),
    });
  }

  public async setEmail(email: string) {
    return await baseFetch<void>("user-profile/email", {
      method: "POST",
      body: JSON.stringify({
        email,
      }),
    });
  }

  public async getUserReferrals(size = 20, page = 0) {
    return await baseFetch<IUserReferral[], true>(
      `user/affiliate/referrals?size=${size}&page=${page}`,
    );
  }

  public async getUserTotp() {
    return await baseFetch<{ isTotpSet: boolean }>("user-profile/totp");
  }

  public async getUserSessions(page = 0, size = 5) {
    return await baseFetch<IUserSession[], true>(
      `user/sessions?size=${size}&page=${page}`,
    );
  }

  public async getTotpSecretAndUrl() {
    return await baseFetch<ITotp>("user-profile/totp", {
      method: "POST",
    });
  }

  public async setUserTotp(totpCode: string) {
    return await baseFetch<void>("user-profile/totp/set", {
      method: "POST",
      body: JSON.stringify({totpCode}),
    });
  }

  public async getBonuses() {
    return await baseFetch<IUserBonus>("bonuses");
  }

  public async spinWheel() {
    return await baseFetch<IBonusClaimByType>("bonuses/by-type/SPINNER/claim", {
      method: "POST",
    });
  }

  public async getUserStats() {
    return await baseFetch<IUserBonusStatistic>("user/bonuses/statistics");
  }

  public async redeemBonusCode(bonusCode: string) {
    return await baseFetch<{ userDepositOffer: IUserDepositOffer; gameName: string | null; gameImageUrl: string | null; freespinsQuantity: number | null; gameSlug: string | null }>("bonuses/redeem-bonus-code", {
      method: "POST",
      body: JSON.stringify({bonusCode}),
    });
  }

  public async firstTimeDeposit(type: string) {
    return await baseFetch<void>(`user/bonuses/first-time-deposit/${type}`, {
      method: "POST",
    });
  }

  public async claimBonus(type: string) {
    return await baseFetch<IBonusClaimByType>(`bonuses/by-type/${type}/claim`, {
      method: "POST",
    });
  }

  public async getActiveBonuses() {
    return await baseFetch<IActiveBonus[], true>("user/bonuses/active");
  }

  public async forfeitBonus(bonusId: number) {
    return await baseFetch<void>(`user/bonuses/${bonusId}/forfeit`, {
      method: "POST",
    });
  }

  public async forfeitWager(wagerId: number) {
    return await baseFetch<void>(`user/wagers/${wagerId}/forfeit`, {
      method: "POST",
    });
  }

  public async requestCancelWager(wagerId: number) {
    return await baseFetch<void>(`user/wagers/${wagerId}/request-cancel`, {
      method: "POST",
    });
  }

  public async getFirstTimeDeposit() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return await baseFetch<any>(`user/bonuses/first-time-deposit`);
  }

  public async getDepositOffers() {
    return await baseFetch<IUserDepositOffer[]>(`user/deposit-offers`);
  }

  public async deactivateDepositOffer(depositOfferId: number) {
    return await baseFetch<void>(
      `user/deposit-offers/${depositOfferId}/deactivate`,
      {
        method: "POST",
      },
    );
  }

  public async activateDepositOffer(depositOfferId: number) {
    return await baseFetch<void>(
      `user/deposit-offers/${depositOfferId}/activate`,
      {
        method: "POST",
      },
    );
  }

  public async getWithdrawalFunds(cryptoName: string) {
    return await baseFetch<IUserWithdrawalFunds>(
      `user/withdrawable-funds/${cryptoName}`,
    );
  }

  public async requestWithdraw(data: IRequestWithdrawForm) {
    return await baseFetch<void>(`user/withdrawal-requests`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async ping() {
    return await baseFetch<void>("ping", {
      method: "POST",
    });
  }

  public async initClick() {
    const uuid = generateUUID();
    const expireDate = dayjs().add(1, "day").toDate();
    setCookie(AFFILIATE_PARAM_KEYS.ckt.cookieKey, uuid, {
      expires: expireDate,
    });
    return await baseFetch<void>("ac/t", {
      method: "POST",
      body: JSON.stringify({
        referralCode: getCookie("refc"),
        token: uuid,
      }),
    });
  }

  public async requestForgotPassword(data: { email: string }) {
    return await baseFetch<void>("forgot-password/request", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async claimAffiliateCommission() {
    return await baseFetch<void>("user/affiliate/claim-available-commissions", {
      method: "POST",
    });
  }

  public async resetPassword(data: {
    password: string;
    passwordConfirmation: string;
    verificationCode: string;
  }) {
    return await baseFetch<void>("forgot-password/reset", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async confirmVerificationCode(verificationCode: string) {
    return await baseFetch<void>("forgot-password/confirm-verification-code", {
      body: JSON.stringify({verificationCode}),
      method: "POST",
    });
  }

  public async verifyEmail(confirmationCode: string) {
    return await baseFetch<void>("user-profile/email/confirm", {
      method: "POST",
      body: JSON.stringify({
        confirmationCode,
      }),
    });
  }

  public async loginWithMagicLink(token: string) {
    return await baseFetch<ILoginResponse>("auth/magic-link", {
      method: "POST",
      body: JSON.stringify({
        token,
      }),
    });
  }

  public async updateNickname(nickname: string) {
    return await baseFetch<void>("user-profile/nickname", {
      method: "PUT",
      body: JSON.stringify({
        nickname,
      }),
    });
  }

  public async socialLogin<T extends OAuthEnum>(data: {
    referralCode?: string;
    clickId?: string;
    referrerUrl?: string;
    inviteCode?: string;
    provider: T;
    payload: OAuthPayloadMap[T];
  }) {
    return await baseFetch<ITokens>("auth/social", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async updateAvatar(fileId: number) {
    return await baseFetch<void>("user-profile/avatar", {
      method: "POST",
      body: JSON.stringify({
        fileId,
      }),
    });
  }

  public async getDailySlotsWager() {
    return await baseFetch<IDailySlotsWager>("user/wagers/daily-slots-wager");
  }

  public async getWheelSpins() {
    return await baseFetch<IWheelSpinWin[]>("user/bonuses/wheel-spins");
  }

  public async getWheelFreespinHistory(data: {
    dateFilter?: DateFilterEnum;
    page?: number;
    size?: number;
  } = {}) {
    const queryParams = new URLSearchParams();

    if (data.dateFilter) {
      queryParams.append("dateFilter", data.dateFilter);
    }
    queryParams.append("page", String(data.page ?? 0));
    queryParams.append("size", String(data.size ?? 10));

    return await baseFetch<IWheelFreespinHistory[], true>(
      `spinner/freespin-history?${queryParams.toString()}`
    );
  }

  public async getFreespins() {
    return await baseFetch<IUserFreespin[], true>("user-freespins");
  }

  public async selfValidate() {
    return await baseFetch<ISelfValidateResponse, false>("slotegrator/self-validate");
  }

  public async getKycStatus() {
    return await baseFetch<IKycStatus>("user/kyc");
  }

  public async getVerificationRewardSteps() {
    return await baseFetch<IVerificationRewardStep[]>("user/verification-rewards");
  }

  public async submitIdCardKyc(data: IKycIdCardPayload) {
    return await baseFetch<void>("user/kyc/id-card", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async submitPassportKyc(data: IKycPassportPayload) {
    return await baseFetch<void>("user/kyc/passport", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  public async createSonioSession() {
    return await baseFetch<ISonioSessionResponse>("user/kyc/sonio/session", {
      method: "POST",
    });
  }

  public async pollSonioStatus() {
    return await baseFetch<IKycStatus>("user/kyc/sonio/status");
  }

  public async getKycMode() {
    return await baseFetch<{ mode: string }>("user/kyc/mode");
  }

  public async getGamesStatus() {
    return await baseFetch<IUserGamesStatus>("me/games/status");
  }

  public async getTicketStatus() {
    return await baseFetch<ITicketStatus>("spinner/ticket-status");
  }

  public async getVerificationRewards() {
    return await baseFetch<IVerificationRewardStep[]>("user/verification-rewards");
  }

  public async claimVerificationReward(eventType: string) {
    return await baseFetch<void>(`user/verification-rewards/event/${eventType}/claim`, {
      method: "POST",
    });
  }

  public async getUsedUnacknowledgedFreespins() {
    return await baseFetch<{
      freespinId: number;
      freespinCount: number;
      totalWonAmountInUsd: number;
      source: string;
      gameImageUrl: string;
    }>("user/verification-rewards/freespins/used-unacknowledged");
  }

  public async acknowledgeFreespin(freespinId: number) {
    return await baseFetch<void>(`user/verification-rewards/freespins/${freespinId}/acknowledge`, {
      method: "POST",
    });
  }

  public async getActiveJourney() {
    return await baseFetch<IJourney>("user/journey");
  }

  public async claimJourneyStep(stepId: number) {
    return await baseFetch<void>(`user/journey/steps/${stepId}/claim`, {
      method: "POST",
    });
  }

  public async skipJourneyStep(stepId: number) {
    return await baseFetch<void>(`user/journey/steps/${stepId}/skip`, {
      method: "POST",
    });
  }

  public async updateGaClientId(gaClientId: string) {
    return await baseFetch<void>("user/tracking/ga-client-id", {
      method: "POST",
      body: JSON.stringify({ gaClientId }),
    });
  }

  public async generateTelegramVerificationToken() {
    return await baseFetch<{ token: string }>("user/telegram-verification/generate-token", {
      method: "POST",
    });
  }
}

export const userService = new UserService();
