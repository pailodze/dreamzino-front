'use client'
import { useEffect, useMemo } from "react";
import { useSlotsStore } from '@/features/game/stores';
import queryString from "query-string";
import { IGame } from "@/types/game";
import useSWR from "swr";
import { useGamePlatform } from "@/features/game/hooks/use-game-platform/use-game-platform";
import { baseFetch } from "@/lib/base-fetch";
import GameCard from "@/features/game/components/game-card/GameCard";
import GameSkeleton from "@/features/game/components/game-skeleton/GameSkeleton";
import LoadMoreGamesButton from "@/components/common/load-more-games-button/LoadMoreGamesButton";
import NothingHere from "@/components/common/nothing-here/NothingHere";
import clsx from "clsx";
import { IGameCategory } from "@/types/game-category";

interface Props {
    categories: IGameCategory[];
}


const GameView = ({ categories }: Props) => {
    const { search, selectedProvider, selectedCategory, parentCategory, page, setPage, totalGamesCount, setGames, games, setTotalGamesCount, setIsPaginationLoading, isPaginationLoading, isNavigating } = useSlotsStore();
    const { platformSupport } = useGamePlatform();

    const queryParams = useMemo(() => {
        return queryString.stringify({
            size: 30,
            page,
            name: search,
            gameProviderSlug: selectedProvider === 'all' ? null : selectedProvider,
            gameCategorySlug: selectedCategory || parentCategory,
            platformSupport,
        }, { skipEmptyString: true, skipNull: true })
    }, [page, search, selectedProvider, selectedCategory, parentCategory, platformSupport])

    const { data, isLoading } = useSWR(platformSupport ? `games?${queryParams}` : null, baseFetch<IGame[], true>, {
        revalidateOnFocus: false,
        revalidateOnReconnect: false,
        dedupingInterval: 7200000, // 2 hours - match server cache
    })

    useEffect(() => {
        if (!data) return;
        setIsPaginationLoading(true);
        setGames(data.data ?? [])
        setTotalGamesCount(data.totalElements ?? 0);

        setIsPaginationLoading(false);
    }, [data, setGames, setIsPaginationLoading, setTotalGamesCount])

    const onLoadMoreClick = () => {
        setPage(page + 1);
        setIsPaginationLoading(true);
    }

    const categoryNameWords = useMemo(() => {
        if (!selectedCategory) return null;
        const name = categories.find(c => c.slug === selectedCategory)?.name;
        return name ? name.split(' ') : null;
    }, [selectedCategory, categories]);

    return (
        <div className="flex flex-col items-center justify-center gap-2 md:gap-5 px-4 md:px-0">
            {categoryNameWords && games.length > 0 && (
                <h2 className="text-white self-start font-gilroy font-bold text-[18px] leading-[24px]">
                    <span className="text-primary">{categoryNameWords[0]}</span>
                    {categoryNameWords.length > 1 && ' ' + categoryNameWords.slice(1).join(' ')}
                </h2>
            )}
            <div className={clsx("grid gap-1 md:gap-2 grid-cols-2 md:grid-cols-5 w-full", {
                'min-h-[300px] md:min-h-[600px]': !isLoading && !isNavigating && !games.length,
            })}>
                {(isLoading || isNavigating) && !isPaginationLoading && (
                    Array.from({length: 30}).map((_, i) => (
                        <GameSkeleton key={i} />
                    ))
                )}
                {!isLoading && !isNavigating && games.length === 0 && (
                    <div className="col-span-2 md:col-span-5 flex items-center justify-center">
                        <NothingHere />
                    </div>
                )}
                {!isNavigating && games.length > 0 && games.map((game) => <GameCard key={game.id} slug={game.slug} imageUrl={game.image} isCountrySupported={game.countrySupported} isFavorite={game.isFavorite} />)}
            </div>
            {games.length > 0 && totalGamesCount > 30 && (
                <div className="max-w-[300px]">
                    <LoadMoreGamesButton totalElementsCount={totalGamesCount} currentElementsCount={games.length} onClick={onLoadMoreClick} isLoading={isPaginationLoading} isDisabled={isPaginationLoading || games.length === totalGamesCount} />
                </div>
            )}
        </div>
    )
}

export default GameView;