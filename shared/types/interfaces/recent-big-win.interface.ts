import { IBase } from "@/shared/types/interfaces/base.interface";

export interface IRecentBigWin extends IBase {
    username: string;
    betAmountInUsd: number;
    winAmountInUsd: number;
    multiplier: number;
    gameImageUrl: string;
    gameSlug: string;
}