import { IBase } from "@/shared/types/interfaces/base.interface";
import { ITransaction } from "@/shared/types/interfaces/transaction.interface";
import { WagerStatusEnum } from "@/shared/types/enums/wager-status.enum";
import { WagerTypeEnum } from "@/shared/types/enums/wager-type.enum";

export interface IMergedBonusItem {
  amount: number;
  amountInUsd: number;
  wagerMultiplier: number | null;
  wagerRequirementInUsd: number | null;
  title: string | null;
  grantedAt: string;
}

export interface IWager extends IBase {
  type: WagerTypeEnum;
  transaction: ITransaction;
  createdAt: string;
  status: WagerStatusEnum;
  expiresAt: string;
  wagerMultiplier: number;
  title: string | null;
  gameImageUrl: string | null;
  cryptoCurrencyName: string | null;
  lockedAmount: number | null;
  lockedAmountInUsd: number | null;
  totalBonusAmount: number | null;
  totalBonusAmountInUsd: number | null;
  totalWagerRequirementInUsd: number | null;
  mergedBonuses: IMergedBonusItem[] | null;
}
