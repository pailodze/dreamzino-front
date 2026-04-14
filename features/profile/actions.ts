"use server";

import { userService } from "@/features/profile/services/user";
import { transactionsService } from "@/features/transactions/services/transactions";
import { tournamentsService } from "@/features/tournaments/services/tournaments";
import { IKycIdCardPayload } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-id-card-payload.interface";
import { IKycPassportPayload } from "@/features/dialogs/components/dialogs/KycVerificationDialog/types/interfaces/kyc-passport-payload.interface";

export const redeemBonusCode = async (bonusCode: string) => {
  const res = await userService.redeemBonusCode(bonusCode);
  return res;
};

export const forfeitBonus = async (bonusId: number) => {
  const res = await userService.forfeitBonus(bonusId);
  return res;
};

export const cancelTransaction = async (transactionId: number) => {
  const res = await transactionsService.cancelTransaction(transactionId);
  return res;
};

export const getTransaction = async (orderId: string) => {
  const res = await transactionsService.getTransactionByOrderId(orderId);
  return res;
};

export const updateCryptoCurrency = async (name: string) => {
  const res = await userService.setActiveCryptoCurrency(name);
  return res;
};

export const resendEmail = async () => {
  const res = await userService.resendEmail();
  return res;
};

export const verifyEmailCode = async (confirmationCode: string) => {
  const res = await userService.verifyEmail(confirmationCode);
  return res;
};

export const updateEmail = async (email: string) => {
  const res = await userService.setEmail(email);
  return res;
};

export const updateNickname = async (nickname: string) => {
  const res = await userService.updateNickname(nickname);
  return res;
};

export const claimAffiliateCommission = async () => {
  const res = await userService.claimAffiliateCommission();
  return res;
};

export const updateAvatar = async (fileId: number) => {
  const res = await userService.updateAvatar(fileId);
  return res;
};

export const joinTournamentBySlug = async (tournamentSlug: string) => {
  const res = await tournamentsService.joinTournament(tournamentSlug);
  return res;
};

export const submitIdCardKyc = async (data: IKycIdCardPayload) => {
  const res = await userService.submitIdCardKyc(data);
  return res;
};

export const submitPassportKyc = async (data: IKycPassportPayload) => {
  const res = await userService.submitPassportKyc(data);
  return res;
};

export const createSonioSession = async () => {
  const res = await userService.createSonioSession();
  return res;
};

export const pollSonioStatus = async () => {
  const res = await userService.pollSonioStatus();
  return res;
};

export const getKycStatus = async () => {
  const res = await userService.getKycStatus();
  return res;
};

export const getKycMode = async () => {
  const res = await userService.getKycMode();
  return res;
};
