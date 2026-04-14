import { TournamentStatusEnum } from "@/types/enums/tournament-status";
import { baseFetch } from "@/lib/base-fetch";
import { ITournament } from "@/types/tournament";
import { ISingleTournament } from "@/types/single-tournament";
import { ILaunchGame } from "@/types/launch-game";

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
