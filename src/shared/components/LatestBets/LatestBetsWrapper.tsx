import { gamesService } from "@/shared/services/game.service";
import LatestBets from "./LatestBets";

interface Props {
  betType: "NORMAL" | "HIGH_ROLLER";
}

const LatestBetsWrapper = async ({ betType }: Props) => {
  const latestBets = await gamesService.getLatestBets(betType);

  return <LatestBets latestBets={latestBets.data ?? []} />;
};

export default LatestBetsWrapper;
