import {IAvatar} from "@/shared/types/interfaces/avatar.interface";

export interface ITournamentPlacement {
    prizeAmount: number;
    username: string;
    placement: number;
    points: number;
    isMe: boolean;
    avatar: IAvatar;
}