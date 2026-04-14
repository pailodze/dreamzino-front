import { NextPage } from "next";
import { IParams } from "@/shared/types/interfaces/params.interface";
import { seoConfiguratorService } from "@/shared/services/seo-configurator.service";
import { serializeMetadata } from "@/shared/helpers/seralize-metadata";
import { gamesService } from "@/shared/services/game.service";
import { userService } from "@/shared/services/user.service";
import GameSlider from "@/shared/components/GameSlider/GameSlider";
import GameIframe from "./components/GameDesktopView/components/GameIframe/GameIframe";
import GameCategorySlider from "@/shared/components/GameCategorySlider/GameCategorySlider";
import { randomizerService } from "@/shared/services/randomizer.service";
import JoobaWidget from "@/shared/components/JoobaWidget/JoobaWidget";

export async function generateMetadata({
  params,
}: IParams<{ slug: string; locale: string }>) {
  const { slug, locale } = await params;
  const metadata = await seoConfiguratorService.getMetadata(
    "game",
    { gameSlug: slug },
    locale
  );
  return serializeMetadata(metadata.data);
}
const GamePage: NextPage<IParams<{ slug: string }>> = async (props) => {
  const { slug } = await props.params;

  const [game, user, randomAmounts] = await Promise.all([
    gamesService.getGameBySlug(slug),
    userService.getMe(),
    randomizerService.getRandomAmounts(),
  ]);
  const isUserFrozenOrSelfExcluded =
    !!user.data && (user.data.frozen || user.data.selfExcluded);

  return (
    <div className="flex flex-col justify-center items-center md:px-10 relative z-10 py-10">
      <div className="max-w-[1276px] flex flex-col gap-5 w-full">
        <div className="flex flex-col w-full">
          <GameIframe
            userActiveCryptoCurrency={user.data?.activeCryptoCurrency}
            gameSlug={game.data.slug}
            isUserAuthorized={!!user.data}
            isGameFavorite={game.data.hasFavorited}
            isUserFrozenOrSelfExcluded={isUserFrozenOrSelfExcluded}
            gameName={game.data.title}
            gameProviderName={game.data.provider.name}
          />
        </div>
        <div className="flex-col gap-8 hidden px-4 md:px-0 md:flex">
          <GameSlider
            queryParams={{
              gameCategorySlug: "hot-games",
            }}
            shouldDisplayViewAllButton={false}
            title={"Recommended Games"}
          />
          <GameCategorySlider
            categoryName="Hot Games"
            categorySlug="hot-games"
            categoryImageUrl="/icons/categories/hot.png"
            gameAmounts={randomAmounts.data["hot-games"].games}
          />
          <GameCategorySlider
            categoryName="Crash Games"
            categorySlug="crash-games"
            categoryImageUrl="/icons/categories/minigames.png"
            gameAmounts={randomAmounts.data["mini-games"].games}
          />
        </div>
      </div>
      <JoobaWidget gameId={game.data?.id} />
    </div>
  );
};

export default GamePage;
