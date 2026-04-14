import {IAvatar} from "@/types/avatar";

export interface ITournamentPlacement {
    prizeAmount: number;
    username: string;
    placement: number;
    points: number;
    isMe: boolean;
    avatar: IAvatar;
}