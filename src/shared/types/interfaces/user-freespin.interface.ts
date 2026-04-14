import {IUser} from "@/shared/types/interfaces/user.interface";
import {IGame} from "@/shared/types/interfaces/game.interface";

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