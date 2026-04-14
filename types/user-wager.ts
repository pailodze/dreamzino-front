import { IWager } from "@/types/wager";

export interface IUserWager extends IWager {
  progress: {
    wageredInUsd: number;
    wageringLeftInUsd: number;
    wagerPercentage: number;
    targetWagerInUsd: number;
  };
}
