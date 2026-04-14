import { IBase } from "@/types/base";
import { ITransaction } from "@/types/transaction";
import { WagerStatusEnum } from "@/types/enums/wager-status";
import { WagerTypeEnum } from "@/types/enums/wager-type";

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
