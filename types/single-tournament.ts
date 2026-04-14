import { IBase } from "@/types/base";
import { ICryptoCurrency } from "@/types/crypto-currency";
import { IFile } from "@/types/file";
import { ITournamentPlacement } from "@/types/tournament-placement";
import { ITournamentPrizeRange } from "@/types/tournament-prize-range";

export interface ISingleTournament extends IBase {
  title: string;
  description: string;
  endsAt: string;
  startsAt: string;
  slug: string;
  prizeAmount: number;
  participantCount: string;
  mobileBannerImage: IFile;
  tabletBannerImage: IFile;
  desktopBannerImage: IFile;
  currency: ICryptoCurrency;
  image: IFile;
  placements: ITournamentPlacement[];
  myPlacement: ITournamentPlacement;
  prizeRanges: ITournamentPrizeRange[];
  isJoined: boolean;
}
