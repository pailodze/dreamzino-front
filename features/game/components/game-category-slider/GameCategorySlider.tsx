"use client";
import { FC } from "react";
import GameSlider from "@/features/game/components/game-slider/GameSlider";
import { useTranslations } from "next-intl";

interface Props {
  categoryName: string;
  categorySlug: string;
  categoryImageUrl?: string;
  clasNames?: {
    sliderWrapper?: string;
    heading?: string;
  }
  seeMoreHref?: string;
}

const GameCategorySlider: FC<Props> = (props) => {
  const t = useTranslations('games');
  const title = t.has(props.categoryName) ? t(props.categoryName) : props.categoryName;

  return (
    <GameSlider
      withObserver={true}
      title={title}
      imageUrl={props.categoryImageUrl}
      viewAllButtonHref={`/slots/all/${props.categorySlug}`}
      queryParams={{
        gameCategorySlug: props.categorySlug,
        size: 24,
      }}
      clasNames={props.clasNames}
      seeMoreHref={props.seeMoreHref}
    />
  );
};

export default GameCategorySlider;
