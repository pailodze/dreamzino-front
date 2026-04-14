import { baseFetch } from "@/shared/api/base/base-fetch";
import { IGame } from "@/shared/types/interfaces/game.interface";
import { ILatestBet } from "@/shared/types/interfaces/latest-bet.interface";
import { IRecentBigWin } from "@/shared/types/interfaces/recent-big-win.interface";
import { ILaunchGame } from "@/shared/types/interfaces/launch-game.interface";
import { IRandomGame } from "@/shared/types/interfaces/random-game.interface";
import { IGameInfo } from "@/shared/types/interfaces/game-info.interface";
import { ISlotegratorLimits } from "@/shared/types/interfaces/slotegrator-limits.interface";
import { hasUtmParams } from "@/shared/utils/utm.utils";
import queryString from "query-string";

class GameService {
  public async getGames({
    page = 0,
    size = 20,
    gameCategoryId = "",
    gameCategorySlug = "",
    gameProviderSlug = "",
    gameProviderId = "",
    name = "",
    countrySupported = "",
    tournamentSlug = "",
  }) {
    const queryParams = new URLSearchParams();
    queryParams.append("page", String(page));
    queryParams.append("size", String(size));
    if (gameCategoryId) {
      queryParams.append("gameCategoryId", "" + gameCategoryId);
    }
    if (gameProviderId) {
      queryParams.append("gameProviderId", "" + gameProviderId);
    }
    if (gameProviderSlug) {
      queryParams.append("gameProviderSlug", "" + gameProviderSlug);
    }

    if (tournamentSlug) {
      queryParams.append("tournamentSlug", "" + tournamentSlug);
    }

    // if (platformSupport) {
    //   queryParams.append("platformSupport", "" + platformSupport);
    // }
    if (name) {
      queryParams.append("name", "" + name);
    }
    if (countrySupported) {
      queryParams.append("countrySupported", "" + countrySupported);
    }

    if (gameCategorySlug) {
      queryParams.append("gameCategorySlug", "" + gameCategorySlug);
    }

    // Pass hasUtm to show all providers if UTM params exist
    if (hasUtmParams()) {
      queryParams.append("hasUtm", "true");
    }

    return await baseFetch<IGame[], true>(`games?${queryParams.toString()}`);
  }

  public async getLatestBets(betType: 'NORMAL' | 'HIGH_ROLLER' = 'NORMAL') {
    const queryParams = queryString.stringify({ size: 10, betType });
    return await baseFetch<ILatestBet[]>(`latest-bets?${queryParams}`);
  }

  public async getRecentBigWins(size = 10) {
    const queryParams = queryString.stringify({ size });
    return await baseFetch<IRecentBigWin[]>(`recent-big-wins?${queryParams}`);
  }

  public async getFavouriteGames(page = 0, size = 24) {
    const queryParams = queryString.stringify({ page, size });
    return await baseFetch<IGame[], true>(`games/favorites?${queryParams}`);
  }

  public async getLastPlayedGames(size = 24) {
    const queryParams = queryString.stringify({ size });
    return await baseFetch<IGame[]>(`games/last-played?${queryParams}`);
  }

  public async launchGame(slug: string, isDemo?: boolean) {
    const queryParams = new URLSearchParams();

    if (typeof isDemo !== "undefined") {
      queryParams.append("demo", String(isDemo));
    }

    return await baseFetch<ILaunchGame>(
      `games/${slug}/launch?${queryParams.toString()}`,
      {
        method: "POST",
      },
    );
  }

  public async getRandomGame() {
    return await baseFetch<IRandomGame>("games/random");
  }

  public async getGameBySlug(slug: string) {
    return await baseFetch<IGameInfo>(`games/${slug}`);
  }

  public async addGameAsFavourite(gameSlug: string) {
    return await baseFetch(`games/${gameSlug}/favorites`, {
      method: "POST",
    });
  }

  public async removeGameFromFavorites(gameSlug: string) {
    return await baseFetch(`games/${gameSlug}/favorites`, {
      method: "DELETE",
    });
  }

  public async getSlotegratorLimits() {
    return await baseFetch<ISlotegratorLimits>("slotegrator/limits");
  }
}

export const gamesService = new GameService();
