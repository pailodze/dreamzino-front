import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import GameIframe from "@/app/[locale]/(main)/game/[slug]/components/GameDesktopView/components/GameIframe/GameIframe";
import { Link } from "@/i18n/navigation";

interface Props {
  gameName: string;
  gameProviderName: string;
  gameProviderSlug: string;
  gameSlug: string;
  isGameFavorite: boolean;
  isUserAuthorized: boolean;
  userActiveCryptoCurrency: string;
  isUserFrozenOrSelfExcluded: boolean;
}

const GameDesktopView: FC<Props> = (props) => {
  return (
      <GameIframe
        userActiveCryptoCurrency={props.userActiveCryptoCurrency}
        gameSlug={props.gameSlug}
        isUserAuthorized={props.isUserAuthorized}
        isGameFavorite={props.isGameFavorite}
        isUserFrozenOrSelfExcluded={props.isUserFrozenOrSelfExcluded}
      />
  );
};

export default GameDesktopView;
