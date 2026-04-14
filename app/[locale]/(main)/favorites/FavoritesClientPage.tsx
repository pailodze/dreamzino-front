'use client';

import { useEffect, useState, useCallback } from "react";
import useSWR from "swr";
import querystring from "query-string";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IGame } from "@/shared/types/interfaces/game.interface";
import GameCard from "@/shared/components/GameCard/GameCard";
import clsx from "clsx";
import LoadingAnimation from "@/shared/components/LoadingAnimation";
import LoadMoreGamesButton from "@/shared/components/LoadMoreGamesButton/LoadMoreGamesButton";
import HeartIcon from "@/shared/components/Icons/HeartIcon";

const FavoritesClientPage = () => {
  const [page, setPage] = useState(0);
  const [games, setGames] = useState<IGame[]>([]);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [totalElementsCount, setTotalElementsCount] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);

  const queryParams = querystring.stringify({
    size: 30,
    page,
  });

  const { data, isLoading, mutate } = useSWR(
    `games/favorites?${queryParams}`,
    baseFetch<IGame[], true>,
  );

  useEffect(() => {
    if (!data) return;
    setTotalElementsCount(data.totalElements);
    if (data?.data) {
      setGames((prev) => {
        return page ? [...prev, ...data.data] : [...data.data];
      });
    }
    setHasLoaded(true);
    setIsPaginationLoading(false);
  }, [data, page]);

  const onClick = () => {
    setIsPaginationLoading(true);
    setPage((prevState) => prevState + 1);
  };

  const handleFavoriteToggle = useCallback((slug: string, isFavorite: boolean) => {
    if (!isFavorite) {
      setGames((prev) => prev.filter((game) => game.slug !== slug));
      setTotalElementsCount((prev) => prev - 1);
    }
  }, []);

  return (
    <div className="flex flex-col gap-[20px] md:gap-10 items-center max-w-content w-full">
      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartIcon width="24" height="24" className="text-primary" filled />
            <span className="font-gilroy font-bold text-[20px] leading-[24px] text-white">
              My Favorite Games
            </span>
          </div>
        </div>
        <div
          className={clsx(
            "grid gap-2 min-h-[400px] grid-cols-3 md:grid-cols-5 lg:grid-cols-10",
            {
              'grid-cols-1 w-full place-items-center': isLoading && page === 0,
            },
          )}
        >
          {isLoading && page === 0 && (
            <div className="col-span-3 md:col-span-5 lg:col-span-10 flex justify-center items-center w-full h-full min-h-[400px]">
              <LoadingAnimation loop />
            </div>
          )}

          {!isLoading && !isPaginationLoading && hasLoaded && !games.length && (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <HeartIcon width="48" height="48" className="text-[#8384A5] mb-4" />
              <p className="text-white/70 font-gilroy text-[16px]">
                You haven't added any favorite games yet
              </p>
              <p className="text-white/50 font-gilroy text-[14px] mt-1">
                Click the heart icon on any game to add it to your favorites
              </p>
            </div>
          )}

          {!!games.length &&
            games.map((game) => (
              <GameCard
                key={game.slug}
                slug={game.slug}
                imageUrl={game.image}
                isCountrySupported={game.countrySupported}
                name={game.name}
                isFavorite={true}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
        </div>
      </div>
      {games.length > 0 && totalElementsCount > 30 && (
        <div className="max-w-[300px]">
          <LoadMoreGamesButton
            totalElementsCount={totalElementsCount || 0}
            currentElementsCount={games?.length || 0}
            onClick={onClick}
            isLoading={isPaginationLoading}
            isDisabled={games?.length === totalElementsCount}
          />
        </div>
      )}
    </div>
  );
};

export default FavoritesClientPage;
