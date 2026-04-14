'use client'
import { FC, useEffect, useState, useRef } from "react";
import Image from "next/image";
import useSWR from "swr";
import { useMemo } from "react";
import querystring from "query-string";
import { useGamePlatform } from "@/shared/hooks/use-game-platform-hook/use-game-platform-hook";
import { baseFetch } from "@/shared/api/base/base-fetch";
import { IGame } from "@/shared/types/interfaces/game.interface";
import GameSkeleton from "@/shared/components/GameSkeleton/GameSkeleton";
import GameCard from "@/shared/components/GameCard/GameCard";
import clsx from "clsx";
import LoadingAnimation from "@/shared/components/LoadingAnimation";
import LoadMoreGamesButton from "@/shared/components/LoadMoreGamesButton/LoadMoreGamesButton";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";


interface Props {
    title?: string;
    icon?: string;
    query: Record<string, string | string[] | undefined>;
}

const GameView: FC<Props> = ({ title, icon, query }) => {
    const { platformSupport } = useGamePlatform();
    const [page, setPage] = useState(0);
    const [games, setGames] = useState<IGame[]>([])
    const [isPaginationLoading, setIsPaginationLoading] = useState(false);
    const [totalElementsCount, setTotalElementsCount] = useState(0);
    const [hasLoaded, setHasLoaded] = useState(false);
    const hasTrackedCategoryViewed = useRef(false);

    // Track game_category_viewed when category loads
    useEffect(() => {
        if (hasLoaded && title && !hasTrackedCategoryViewed.current) {
            hasTrackedCategoryViewed.current = true;
            const eventData = {
                category_name: title,
            };
            gtag.capture('game_category_viewed', eventData);
            amp.capture('game_category_viewed', eventData);
        }
    }, [hasLoaded, title]);

    const queryParams = useMemo(() => {
        const params = {
            size: 30,
            platformSupport: platformSupport,
            page,
            ...query,
        };

        return querystring.stringify(params); 
    }, [platformSupport, query, page]);

    const { data, isLoading } = useSWR(
        platformSupport ? `games?${queryParams}` : null,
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
    }, [data, page, totalElementsCount]);


    useEffect(() => {
        setGames([]);
        setPage(0);
    }, [JSON.stringify(query)]);


    const onClick = () => {
        setIsPaginationLoading(true);
        setPage((prevState) => prevState + 1);
    }

    return (
        <div className="flex flex-col gap-[20px] md:gap-10 items-center">
            <div className="flex flex-col gap-2 w-full">
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-1 w-full">
                        {icon && <Image src={icon} alt={''} width={24} height={24} />}
                        {title && (<span className="font-gilroy font-bold text-[20px] leading-[24px] text-white">{title}</span>
                        )}
                    </div>
                </div>
                <div
                    className={clsx(
                        "grid gap-1 md:gap-2 min-h-[400px] grid-cols-2 md:grid-cols-5 w-full",
                        {
                            'grid-cols-1 w-full place-items-center': isLoading && page === 0,
                        },
                    )}
                >
                    {isLoading && page === 0 && (
                        <div className="col-span-2 md:col-span-5 flex justify-center items-center w-full h-full min-h-[400px]">
                            <LoadingAnimation loop />
                        </div>
                    )}

                    {!isLoading && !isPaginationLoading && hasLoaded && !games.length && (
                        <div className="col-span-full text-center py-8">No games found</div>
                    )}

                    {!!games.length &&
                        games.map((game) => (
                            <GameCard
                                key={game.slug}
                                slug={game.slug}
                                imageUrl={game.image}
                                isCountrySupported={game.countrySupported}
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
    )
}

export default GameView;