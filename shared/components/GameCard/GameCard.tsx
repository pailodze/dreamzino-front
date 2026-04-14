"use client";

import { FC, useState, useEffect } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import CountryRestriction from "@/shared/components/GameCard/components/CountryRestriction/CountryRestriction";
import PlayButton from "@/shared/components/GameCard/components/PlayButton/PlayButton";
import { addToast } from "@heroui/toast";
import PlayerAmountIcon from "@/shared/components/Icons/PlayerAmountIcon";
import clsx from "clsx";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import useAuthStore from "@/shared/stores/auth.store";
import useFavoritesStore from "@/shared/stores/favorites.store";
import HeartIcon from "@/shared/components/Icons/HeartIcon";
import { toggleFavorite } from "@/shared/actions/game.actions";
import { useSWRConfig } from "swr";
import { gtag } from "@/shared/services/analytics.service";
import { amp } from "@/shared/services/analytics-v2.service";

interface Props {
  slug: string;
  imageUrl: string;
  isCountrySupported: boolean;
  name?: string
  isFavorite?: boolean;
  onFavoriteToggle?: (slug: string, isFavorite: boolean) => void;
}

const GameCard: FC<Props> = (props) => {
  const { open } = useDialog();
  const isAuthorized = useAuthStore((state) => state.isAuthorized);
  const { addFavorite, removeFavorite } = useFavoritesStore();
  const isFavoriteFromStore = useFavoritesStore((state) => state.favoriteSlugs.has(props.slug));
  const { mutate } = useSWRConfig();

  const [isLoading, setIsLoading] = useState(true);
  const [isFavoriteLoading, setIsFavoriteLoading] = useState(false);

  const isFavorite = isFavoriteFromStore || props.isFavorite;

  useEffect(() => {
    if (props.isFavorite) {
      addFavorite(props.slug);
    }
  }, [props.isFavorite, props.slug, addFavorite]);

  const updateFavoritesCache = (adding: boolean) => {
    mutate(
      (key: string) => typeof key === 'string' && key.startsWith('games/favorites'),
      (currentData: { data: { slug: string }[] } | undefined) => {
        if (!currentData?.data) return currentData;

        if (adding) {
          const alreadyExists = currentData.data.some(game => game.slug === props.slug);
          if (alreadyExists) return currentData;

          const newGame = {
            slug: props.slug,
            name: props.name || '',
            image: props.imageUrl,
            countrySupported: props.isCountrySupported,
            isFavorite: true,
          };
          return {
            ...currentData,
            data: [newGame, ...currentData.data]
          };
        } else {
          return {
            ...currentData,
            data: currentData.data.filter(game => game.slug !== props.slug)
          };
        }
      },
      { revalidate: false }
    );
  };

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isFavoriteLoading) return;

    setIsFavoriteLoading(true);
    const res = await toggleFavorite(props.slug, !!isFavorite);
    setIsFavoriteLoading(false);

    if (res.ok) {
      const newValue = !isFavorite;

      // Track favorite toggle
      const eventData = {
        game_slug: props.slug,
        is_favorite: newValue,
      };
      gtag.capture('game_favorite_toggled', eventData);
      amp.capture('game_favorite_toggled', eventData);

      if (newValue) {
        addFavorite(props.slug);
      } else {
        removeFavorite(props.slug);
      }
      updateFavoritesCache(newValue);
      props.onFavoriteToggle?.(props.slug, newValue);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (!props.isCountrySupported) {
      addToast({
        title: 'Region restricted',
        description: 'Disable VPN to play',
        color: "warning"
      })
      return;
    }

    if (!isAuthorized) {
      e.preventDefault();
      e.stopPropagation();
      open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
    }
  };

  const cardClassName = clsx(`w-full rounded-xl flex flex-col gap-2 border h-fit`, {
    'border-[#E8364B]': !props.isCountrySupported,
    'border-transparent': props.isCountrySupported,
    'cursor-not-allowed': !props.isCountrySupported
  });

  const cardContent = (
    <>
      <div className={`relative overflow-hidden rounded-xl group`}>
        {isAuthorized && (
          <button
            onClick={handleFavoriteClick}
            disabled={isFavoriteLoading}
            className={clsx(
              "absolute top-2 right-2 z-30 p-1.5 rounded-full bg-black/50 backdrop-blur-sm transition-colors",
              isFavoriteLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-black/70"
            )}
          >
            <HeartIcon
              width="18"
              height="18"
              className={isFavorite ? "text-primary" : "text-white/70"}
              filled={isFavorite}
            />
          </button>
        )}
        {/* {!!props.onlinePlayers && (
          <div className="absolute top-[6px] backdrop-blur-[10px] left-[7px] flex items-center gap-1 px-1 py-0 h-[16px] rounded-[5px] bg-white/8 backdrop-blur-[10px]">
            <PlayerAmountIcon />
            <p className="text-[10px] font-medium text-white leading-4">
              {props.onlinePlayers}
            </p>
          </div>
        )} */}
        {!props.isCountrySupported && (
          <div className='absolute w-full h-full flex items-end justify-center pb-1.5 z-10' style={{
            background: 'linear-gradient(180deg, rgba(26, 23, 38, 0.4) 0%, #E8364B 100%)'
          }}>
            <span className='font-gilroy text-center absolute font-semibold text-[14px] z-20 leading-[16px] text-white'>Game restricted in your country</span>
          </div>
        )}

        {isLoading && props.imageUrl && (
          <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-[#FFFFFF12] animate-pulse z-20 aspect-[98/122] md:aspect-[297/193]">
            <h1 className="font-extrabold text-[21px] leading-6 text-white">
              MY<span className="text-primary">BC</span>
            </h1>
          </div>
        )}

        {props.imageUrl ? (
          <Image
            width={140}
            height={189}
            onLoad={() => setIsLoading(false)}
            className={clsx(
              "object-cover w-full transition-opacity duration-500  aspect-[297/193]",
              !props.isCountrySupported && "opacity-50",
              isLoading ? "opacity-0" : "opacity-100"
            )}
            alt={"Game Image"}
            src={props.imageUrl}
          />
        ) : (
          <div className="w-full flex flex-col items-center justify-center bg-elevation  z-20 p-2  aspect-[297/193]">
            <h1 className="font-extrabold text-[21px] leading-6 text-white">
              MY<span className="text-primary">BC</span>
            </h1>
            <p className="text-[12px] font-medium text-white leading-4 mt-2 text-center">
              {props.name}
            </p>
          </div>
        )}
      </div>
    </>
  );

  if (!props.isCountrySupported) {
    return (
      <div
        onClick={handleClick}
        className={cardClassName}
      >
        {cardContent}
      </div>
    );
  }

  return (
    <Link
      onClick={handleClick}
      href={`/game/${props.slug}`}
      className={cardClassName}
    >
      {cardContent}
    </Link>
  );
};

export default GameCard;
