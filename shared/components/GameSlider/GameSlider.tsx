"use client";
import React, { FC, useCallback, useEffect, useRef, useState } from "react";
import { IGame } from "@/shared/types/interfaces/game.interface";
import { Skeleton } from "@heroui/skeleton";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import SliderNavButtons from "@/shared/components/SliderNavButtons/SliderNavButtons";
import GameCard from "@/shared/components/GameCard/GameCard";
import GameSkeleton from "@/shared/components/GameSkeleton/GameSkeleton";
import useSWR from "swr";
import { baseFetch } from "@/shared/api/base/base-fetch";
import queryString from "query-string";
import { useGamePlatform } from "@/shared/hooks/use-game-platform-hook/use-game-platform-hook";
import { Link } from "@/i18n/navigation";


interface Props {
    title: string;
    imageUrl?: string;
    queryParams?: { [key: string]: string | number };
    games?: IGame[];
    endPoint?: string;
    shouldFetch?: boolean;
    withObserver?: boolean;
    shouldDisplayViewAllButton?: boolean;
    viewAllButtonHref?: string;
    gameAmounts?: number[];
    areAllGamesFavorite?: boolean;
    clasNames?: {
        sliderWrapper?: string;
        heading?: string;
    }
    seeMoreHref?: string;
    onFavoriteToggle?: (slug: string, isFavorite: boolean) => void;
}

const GamesSlider: FC<Props> = (props) => {
    const shouldFetch = props.shouldFetch ?? true;
    const { platformSupport } = useGamePlatform();
    const [isInView, setIsInView] = useState(!props.withObserver);
    const t = useTranslations();
    const mockData = Array.from({ length: 15 }, (_, i) => i + 1);
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        slidesToScroll: 1,
        dragFree: true,
        breakpoints: {
            '(min-width: 768px)': { dragFree: false },
        },
    });
    const containerRef = useRef<HTMLDivElement | null>(null);
    const shouldDisplayViewAllButton = props.shouldDisplayViewAllButton ?? true;

    const queryParams = queryString.stringify({
        size: 24,
        ...(props.queryParams || {}),
        platformSupport,
    });

    const { data: games } = useSWR(
        shouldFetch && isInView && platformSupport ? `${props.endPoint ?? 'games'}?${queryParams}` : null,
        baseFetch<IGame[], true>,
        {
            dedupingInterval: 72000,
        }
    );

    useEffect(() => {
        if (!props.withObserver) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            {
                root: null,
                threshold: 0.2,
            },
        );

        if (containerRef.current) {
            observer.observe(containerRef.current);
        }

        return () => {
            if (observer) {
                observer.disconnect();
            }
        };
    }, [props.withObserver]);

    return (
        <div ref={containerRef}>
            <div className="flex w-full items-center justify-between  md:px-0 mb-2.5">
                <div className="flex gap-1.5 items-center">
                    {props.imageUrl && (
                        <Image
                            className="relative z-10 w-[28px] h-[28px]"
                            src={props.imageUrl}
                            width={28}
                            quality={100}
                            height={28}
                            alt=""
                        />
                    )}
                    <div className="flex flex-col items-center">
                        <h2 className="flex relative font-gilroy text-[20px] leading-[24px] font-bold gap-[4px]">
                            <span className="z-10 relative">{t(props.title)} </span>
                            <div className="w-[100px] absolute left-[calc(50%-50px)] top-[calc(50%-0.5px)]" style={{
                              
                            }}></div>
                        </h2>
                    </div>
                </div>
                <div className="flex items-center gap-2 md:gap-5">
                    {props.seeMoreHref && (
                        <Link href={props.seeMoreHref} className="font-gilroy font-medium text-[#F9F9F9B2] text-[12px] leading-[18px]"><span className="hidden md:inline">See</span> More</Link>
                    )}
                    <div className="flex gap-2">
                        {emblaApi ? (
                            <SliderNavButtons
                                classNames={{ button: "w-8 h-8", wrapper: "!gap-1" }}
                                emblaApi={emblaApi}
                            />
                        ) : (
                            <div className="flex items-center justify-center gap-1">
                                <Skeleton className="w-8 h-8 rounded-lg after:!bg-transparent !bg-transparent backdrop-blur-[50px]" />
                                <Skeleton className="w-8 h-8 rounded-lg after:!bg-transparent !bg-transparent backdrop-blur-[50px]" />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="relative md:pl-0">
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex gap-1 md:gap-2">
                        {shouldFetch && !!games?.data?.length
                            ? games.data.map((game, idx) => (
                                <div
                                    className="flex-shrink-0 w-[calc(47.6%-3.8px)] md:w-[calc(20%-6.4px)]"
                                    key={game.id}
                                >
                                    <GameCard
                                        slug={game.slug}
                                        name={game.name}
                                        imageUrl={game.image}
                                        isCountrySupported={game.countrySupported}
                                        isFavorite={game.isFavorite || props.areAllGamesFavorite}
                                        onFavoriteToggle={props.onFavoriteToggle}
                                    />
                                </div>
                            ))
                            : !!props.games?.length
                                ? props.games.map((game, idx) => (
                                    <div
                                        className="flex-shrink-0 w-[calc(47.6%-3.8px)] md:w-[calc(20%-6.4px)]"
                                        key={game.id}
                                    >
                                        <GameCard
                                            slug={game.slug}
                                            imageUrl={game.image}
                                            isCountrySupported={game.countrySupported}
                                            isFavorite={game.isFavorite || props.areAllGamesFavorite}
                                        />
                                    </div>
                                ))
                                : mockData.map((item) => (
                                    <GameSkeleton key={item} variant="slider" />
                                ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GamesSlider;
