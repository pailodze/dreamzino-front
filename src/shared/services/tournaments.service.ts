import { TournamentStatusEnum } from "@/shared/types/enums/tournament-status.enum";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { ITournament } from "@/shared/types/interfaces/tournament.interface";
import { ISingleTournament } from "@/shared/types/interfaces/single-tournament.interface";
import { ILaunchGame } from "@/shared/types/interfaces/launch-game.interface";

class TournamentsService {
  public async getTournaments(
    status: TournamentStatusEnum = TournamentStatusEnum.Active,
  ) {
    return await baseFetch<ITournament[]>(`tournaments?status=${status}`);
  }

  public async getTournament(slug: string) {
    return await baseFetch<ISingleTournament>(`tournaments/${slug}`);
  }

  public async joinTournament(slug: string) {
    return await baseFetch<ILaunchGame>(`tournaments/${slug}/join`, {
      method: "POST",
    });
  }
}

export const tournamentsService = new TournamentsService();
