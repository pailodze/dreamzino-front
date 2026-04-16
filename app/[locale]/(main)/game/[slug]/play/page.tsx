import { userService } from "@/features/profile/services/user";
import { gamesService } from "@/features/game/services/game";
import { NextPage } from "next";
import GameView from "@/features/game/components/GamePlayView";
import JoobaWidget from "@/components/common/jooba-widget/JoobaWidget";

const PlayGamePage: NextPage<{
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ isDemo: string }>;
}> = async (props) => {
  const [user, params, searchParams] = await Promise.all([
    userService.getMe(),
    props.params,
    props.searchParams,
  ]);
  const game = await gamesService.getGameBySlug(params.slug);

  const isUserFrozenOrSelfExcluded = user.data && (user.data.selfExcluded || user.data.frozen);

  return (
    <>
      <div className="fixed inset-0 top-[64px] md:top-[72px] bg-black">
        <GameView
          userActiveCryptoCurrency={user.data?.activeCryptoCurrency ?? ""}
          gameSlug={params.slug}
          isDemo={searchParams.isDemo === "true"}
          isUserAuthorized={!!user.data}
          isUserFrozenOrSelfExcluded={!!isUserFrozenOrSelfExcluded}
        />
      </div>
      {game.data?.id && <JoobaWidget gameId={game.data.id} />}
    </>
  );
};

export default PlayGamePage;
