import { WagerProgressEnum } from "@/features/promotions/enums/day-promotion-card/wager-progress";

export interface IDailyWagerProgress {
    dayNumber: number;
    freeSpinPercentage: number;
    freeSpinRewardAmount: number;
    expiresAt: string;
    depositAmountInUsd: number;
    wagerMultiplier: number;
    userWagerProgress?: {
        wageredInUsd: number;
        wageringLeftInUsd: number;
        wagerPercentage: number;
        targetWagerInUsd: number;
    };
    status: WagerProgressEnum;
}