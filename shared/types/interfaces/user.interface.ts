import { IFile } from "@/shared/types/interfaces/file.interface";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";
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
