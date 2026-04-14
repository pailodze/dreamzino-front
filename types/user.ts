import { IFile } from "@/types/file";
import { CryptoNamesEnum } from "@/types/enums/crypto-names";
import { IVipLevel } from "./vip-level.interface";

export interface IUser {
  id: number;
  username: string;
  nickname: string;
  email: string;
  isEmailVerified: boolean;
  role: string;
  permissions: string[];
  activeCryptoCurrency: CryptoNamesEnum;
  avatar: IFile;
  selfExcluded: boolean;
  frozen: boolean;
  selfExclusionCooldownComplete: boolean;
  selfExclusionCooldownInProgress: boolean;
  selfExclusionExpiresAt: string;
  userLevel: IVipLevel;
  isQualified: boolean;
  hasTelegramBonus: boolean;
  telegramBonusClaimed?: boolean;
  campaignToken?: string;
  phoneNumber?: string;
  createdAt?: string;
}
