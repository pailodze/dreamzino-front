import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag";
import { FC } from "react";
import GameIframe from "@/features/game/components/game-desktop-view/GameIframe";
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
        gameName={props.gameName}
        gameProviderName={props.gameProviderName}
      />
  );
};

export default GameDesktopView;
