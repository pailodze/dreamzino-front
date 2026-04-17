"use client";
import React, { FC, useEffect, useRef, useState } from "react";
import { IGame } from "@/types/game";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import SliderNavButtons from "@/components/ui/slider-nav-buttons/SliderNavButtons";
import GameCard from "@/features/game/components/game-card/GameCard";
import useSWR from "swr";
import { baseFetch } from "@/lib/base-fetch";
import queryString from "query-string";
import { useGamePlatform } from "@/features/game/hooks/use-game-platform/use-game-platform";
import { Link } from "@/i18n/navigation";


interface Props {
    title: string;
    imageUrl?: string;
    queryParams?: { [key: string]: string | number };
    games?: IGame[];
    endPoint?: string;
    shouldFetch?: boolean;
    withObserver?: boolean;
    viewAllButtonHref?: string;
    areAllGamesFavorite?: boolean;
    onFavoriteToggle?: (slug: string, isFavorite: boolean) => void;
}

const GameSlider: FC<Props> = (props) => {
    const shouldFetch = props.shouldFetch ?? true;
    const { platformSupport } = useGamePlatform();
    const [isInView, setIsInView] = useState(!props.withObserver);
    const t = useTranslations();
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        slidesToScroll: 1,
        dragFree: true,
        breakpoints: {
            '(min-width: 768px)': { dragFree: false },
        },
    });
    const containerRef = useRef<HTMLDivElement | null>(null);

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

    const title = t.has(props.title) ? t(props.title) : props.title;
    const gamesList = shouldFetch ? games?.data : props.games;
    const totalCount = games?.totalElements;
    const viewAllLabel = t('common.viewAll');

    return (
        <div ref={containerRef} className="flex flex-col gap-[14px] md:gap-[18px] w-full">
            <div className="flex w-full items-center justify-between px-3 md:px-0">
                <div className="flex items-center gap-2 md:gap-3">
                    {!!props.imageUrl && (
                        <div className="relative w-[18px] h-[18px] md:w-5 md:h-5 shrink-0">
                            <Image
                                src={props.imageUrl}
                                alt=""
                                fill
                                quality={100} 
                            />
                        </div>
                    )}
                    <h2 className="font-alexandria font-semibold text-[18px] leading-[27px] md:text-[22px] md:leading-[30px] text-white whitespace-nowrap">
                        {title}
                    </h2>
                </div>

                <div className="flex items-center gap-3">
                    {props.viewAllButtonHref && (
                        <Link
                            href={props.viewAllButtonHref}
                            className="flex items-center h-[30px] md:h-8 pl-[10px] md:pl-3 md:gap-[2px] rounded-full bg-[#1F2432] font-montserrat font-semibold text-[10px] leading-[16px] md:text-[12.8px] md:leading-[17.92px] text-white/[0.87] whitespace-nowrap hover:bg-[#252b3b] transition-colors"
                        >
                            <span>{viewAllLabel}</span>
                            {typeof totalCount === 'number' ? (
                                <span className="flex items-center justify-center pl-1 pr-[6px] md:pl-1 md:pr-3 font-montserrat font-semibold text-[12.8px] leading-[17.92px] md:text-[14px] md:leading-[21px] text-white">
                                    {totalCount}
                                </span>
                            ) : (
                                <span className="pr-[6px] md:pr-3" />
                            )}
                        </Link>
                    )}
                    <div className="hidden md:block">
                        <SliderNavButtons emblaApi={emblaApi} />
                    </div>
                </div>
            </div>

            <div className="relative -mr-3 md:-mr-[8px] lg:-mr-[18px]">
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex gap-[10px] md:gap-[12px] pl-3 md:pl-0">
                        {gamesList?.map((game, index) => (
                            <GameCard
                                key={game.id}
                                slug={game.slug}
                                name={game.name}
                                imageUrl={game.image}
                                isCountrySupported={game.countrySupported}
                                isFavorite={game.isFavorite || props.areAllGamesFavorite}
                                onFavoriteToggle={props.onFavoriteToggle}
                                className={`shrink-0 ${index === (gamesList.length - 1) ? 'mr-3 md:mr-[8px] lg:mr-[18px]' : ''}`}
                            />
                        ))}
                    </div>
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-[59px] bg-gradient-to-l from-[#0C0D12]/30 to-transparent md:hidden" />
            </div>
        </div>
    );
};

export default GameSlider;
