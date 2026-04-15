"use client";
import { ILatestBet } from "@/types/latest-bet";
import { FC, useEffect, useState } from "react";
import { useWebsocket } from "@/hooks/use-websocket";
import RecentWinItem from "@/features/transactions/components/recent-wins/RecentWinItem";
import { SOCKET_ACTIONS } from "@/config";

interface Props {
  latestBets: ILatestBet[];
  isTablet: boolean;
  isMobile: boolean;
}

const LiveWins: FC<Props> = (props) => {
  const sliceAmount = props.isMobile ? 3 : props.isTablet ? 5 : 10;
  const [liveWins, setLiveWins] = useState<ILatestBet[]>(
    props.latestBets.slice(0, sliceAmount),
  );

  const { addListener } = useWebsocket();

  useEffect(() => {
    addListener({
      action: SOCKET_ACTIONS.LatestBets,
      update: (data) => {
        setLiveWins((prevState) => {
          const values = [...prevState];
          if (data.data.winAmountInUsd > 0) {
            values.pop();
            values.unshift(data.data);
          }
          return values;
        });
      },
    });
  }, [addListener, liveWins]);

  // TODO: fix this fcking loop
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-[9.33px] md:gap-2 lg:gap-[9.33px] max-w-full overflow-y-auto max-h-48 no-scrollbar">
      {liveWins.map(
        (latestBet) =>
          latestBet.winAmountInUsd > 0 && (
            <RecentWinItem
              key={latestBet.id}
              gameImage={latestBet.game.image}
              multiplier={latestBet.multiplier.toString()}
              username={latestBet.username}
              betAmount={latestBet.betAmountInUsd}
              winAmount={latestBet.winAmountInUsd}
              gameSlug={latestBet.game.slug}
            />
          ),
      )}
    </div>
  );
};

export default LiveWins;
