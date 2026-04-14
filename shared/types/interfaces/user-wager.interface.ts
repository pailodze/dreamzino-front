import { IWager } from "@/shared/types/interfaces/wager.interface";

export interface IUserWager extends IWager {
  progress: {
    wageredInUsd: number;
    wageringLeftInUsd: number;
    wagerPercentage: number;
    targetWagerInUsd: number;
  };
}
