import { gamesService } from "@/features/game/services/game";
import RecentWins from "./RecentWins";

const RecentWinsWrapper = async () => {
  const recentBigWins = await gamesService.getRecentBigWins(10);

  return <RecentWins recentBigWins={recentBigWins.data ?? []} />;
};

export default RecentWinsWrapper;
