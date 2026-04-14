import {IBase} from "@/shared/types/interfaces/base.interface";
import {ICryptoCurrency} from "@/shared/types/interfaces/crypto-currency.interface";
import {IFile} from "@/shared/types/interfaces/file.interface";
import {ITournamentPlacement} from "@/shared/types/interfaces/tournament-placement.interface";

export interface ITournament extends IBase {
  isJoined: boolean;
  title: string;
  slug: string;
  startsAt: string;
  endsAt: string;
  prizeAmount: number;
  participantCount: number;
  currency: ICryptoCurrency;
  myRanking: number;
  image: IFile;
  placements: ITournamentPlacement[];
  myPlacement: ITournamentPlacement
}