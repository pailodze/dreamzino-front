"use server";

import { gamesService } from "@/features/game/services/game";

export const toggleFavorite = async (gameSlug: string, isFavorite: boolean) => {
  const res = isFavorite
    ? await gamesService.removeGameFromFavorites(gameSlug)
    : await gamesService.addGameAsFavourite(gameSlug);

  return res;
};
