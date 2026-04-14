import { IBase } from "@/types/base";

export interface IRecentBigWin extends IBase {
    username: string;
    betAmountInUsd: number;
    winAmountInUsd: number;
    multiplier: number;
    gameImageUrl: string;
    gameSlug: string;
}