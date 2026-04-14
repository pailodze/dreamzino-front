"use server";

import { gamesService } from "@/shared/services/game.service";

export const toggleFavorite = async (gameSlug: string, isFavorite: boolean) => {
  const res = isFavorite
    ? await gamesService.removeGameFromFavorites(gameSlug)
    : await gamesService.addGameAsFavourite(gameSlug);

  return res;
};
