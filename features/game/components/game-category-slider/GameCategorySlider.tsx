"use client";
import { FC } from "react";
import GameSlider from "@/features/game/components/game-slider/GameSlider";
import { useTranslations } from "next-intl";

interface Props {
  categoryName: string;
  categorySlug?: string;
  categoryImageUrl?: string;
  endPoint?: string;
  viewAllButtonHref?: string;
  seeMoreHref?: string;
  areAllGamesFavorite?: boolean;
}

const GameCategorySlider: FC<Props> = (props) => {
  const t = useTranslations('games');
  const title = t.has(props.categoryName) ? t(props.categoryName) : props.categoryName;
  const viewAllButtonHref =
    props.viewAllButtonHref
    ?? props.seeMoreHref
    ?? (props.categorySlug ? `/slots/all/${props.categorySlug}` : undefined);

  return (
    <GameSlider
      withObserver={true}
      title={title}
      imageUrl={props.categoryImageUrl}
      endPoint={props.endPoint}
      viewAllButtonHref={viewAllButtonHref}
      areAllGamesFavorite={props.areAllGamesFavorite}
      queryParams={props.categorySlug ? { gameCategorySlug: props.categorySlug, size: 24 } : { size: 24 }}
    />
  );
};

export default GameCategorySlider;
