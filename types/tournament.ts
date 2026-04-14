import {IBase} from "@/types/base";
import {ICryptoCurrency} from "@/types/crypto-currency";
import {IFile} from "@/types/file";
import {ITournamentPlacement} from "@/types/tournament-placement";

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