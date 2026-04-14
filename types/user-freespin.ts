import {IUser} from "@/types/user";
import {IGame} from "@/types/game";

export interface IUserFreespin {
    id: number;
    user: IUser;
    game: IGame;
    quantity: number;
    usedCount: number,
    remainingCount: number,
    status: string;
    createdAt: string;
    expiresAt?: string;
    wagerMultiplier: number;
    maxWinAmountInUsd: number;
}