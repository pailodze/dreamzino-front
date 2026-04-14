import { gamesService } from "@/shared/services/game.service";
import RecentWins from "./RecentWins";

const RecentWinsWrapper = async () => {
  const recentBigWins = await gamesService.getRecentBigWins(10);

  return <RecentWins recentBigWins={recentBigWins.data} />;
};

export default RecentWinsWrapper;
