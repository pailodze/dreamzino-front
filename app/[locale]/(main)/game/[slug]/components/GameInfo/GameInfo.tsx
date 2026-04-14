import React, { FC } from "react";
import GameHeadingWithImage from "@/app/[locale]/(main)/game/[slug]/components/GameInfo/components/GameHeadingWithImage/GameHeadingWithImage";
import { ITag } from "@/shared/types/interfaces/tag.interface";
import GameTags from "@/app/[locale]/(main)/game/[slug]/components/GameInfo/components/GameTags/GameTags";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";

interface Props {
  gameOriginalImageSrc: string;
  gameImageSrc: string;
  gameName: string;
  gameProviderName: string;
  gameTags: ITag[];
  gameDescription: string;
  gameProviderSlug: string;
}

const GameInfo: FC<Props> = (props) => {
  return (
    <div className="bg-surface-contrast-black-40 rounded-2xl px-4 p-6 lg:px-6 flex flex-col gap-4 md:gap-6 lg:gap-4">
      <div className="flex justify-between flex-col lg:flex-row lg:pb-5 lg:border-b border-stroke-light">
        <GameHeadingWithImage
          gameProviderName={props.gameProviderName}
          gameName={props.gameName}
          gameOriginalImageSrc={props.gameOriginalImageSrc}
          gameImageSrc={props.gameImageSrc}
          gameProviderSlug={props.gameProviderSlug}
        />
        <GameTags gameTags={props.gameTags} />
      </div>
      <Typography
        className="!text-text-secondary"
        type={TypographyTypeEnum.BodyThreeRegular}
        htmlTag={TypographyHtmlTagEnum.Paragraph}
      >
        {props.gameDescription}
      </Typography>
    </div>
  );
};

export default GameInfo;
