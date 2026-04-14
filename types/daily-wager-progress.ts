import { WagerProgressEnum } from "@/features/promotions/components/day-promotion-card/types/enums/wager-progress.enum";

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