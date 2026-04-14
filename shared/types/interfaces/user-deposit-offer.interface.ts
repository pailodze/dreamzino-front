import { IFile } from "@/shared/types/interfaces/file.interface";
import { IBase } from "@/shared/types/interfaces/base.interface";

export interface IUserDepositOffer extends IBase {
  title: string;
  activated: boolean;
  image: IFile;
  properties: { key: string; value: string }[];
  expiresAt: string;

  // Deposit bonus fields
  minDepositAmountInUsd: number | null;
  maxDepositAmountInUsd: number | null;
  freespinQuantityMode: "FIXED" | "PERCENTAGE" | null;
  freespinPercentage: number | null;
  fixedFreespinQuantity: number | null;
  claimed: boolean;
  gameName: string | null;
  gameSlug: string | null;
  gameImageUrl: string | null;
  wagerMultiplier: number | null;
  wagerExpirationHours: number | null;

  // Wager progress fields
  depositAmountInUsd: number | null;
  currentWageredInUsd: number | null;
  targetWagerInUsd: number | null;
  wageringLeftInUsd: number | null;
  wagerPercentage: number | null;
  wagerStatus: "ACTIVE" | "SUCCESS" | "EXPIRED" | "FORFEITED" | null;
}
