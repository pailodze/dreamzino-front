import {IBase} from "@/types/base";
import {IGame} from "@/types/game";
import {ICryptoCurrency} from "@/types/crypto-currency";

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