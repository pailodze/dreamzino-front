import {IBase} from "@/shared/types/interfaces/base.interface";
import {IGame} from "@/shared/types/interfaces/game.interface";
import {ICryptoCurrency} from "@/shared/types/interfaces/crypto-currency.interface";

export interface ILatestBet extends IBase{
    game: IGame;
    username: string;
    betAmountInUsd: number;
    winAmountInUsd: number;
    multiplier: number;
    cryptoCurrency: ICryptoCurrency;
    betType: 'NORMAL' | 'HIGH_ROLLER'
    createdAt: string;
}