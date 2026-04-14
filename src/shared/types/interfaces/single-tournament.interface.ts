import { IBase } from "@/shared/types/interfaces/base.interface";
import { ICryptoCurrency } from "@/shared/types/interfaces/crypto-currency.interface";
import { IFile } from "@/shared/types/interfaces/file.interface";
import { ITournamentPlacement } from "@/shared/types/interfaces/tournament-placement.interface";
import { ITournamentPrizeRange } from "@/shared/types/interfaces/tournament-prize-range.interface";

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
