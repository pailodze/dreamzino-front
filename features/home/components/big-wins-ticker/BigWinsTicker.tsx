import { FC } from "react";
import Image from "next/image";
import { gamesService } from "@/features/game/services/game";
import { IRecentBigWin } from "@/types/recent-big-win";
import BigWinsTickerClient from "./BigWinsTickerClient";

const GAME_THUMB = "/icons/big-wins/game-thumb.png";

const MOCK_WINS: IRecentBigWin[] = [
  {
    id: 1,
    username: "U*****R",
    betAmountInUsd: 250,
    winAmountInUsd: 37500,
    multiplier: 150,
    gameImageUrl: GAME_THUMB,
    gameSlug: "madame-destiny",
  },
  {
    id: 2,
    username: "J*****N",
    betAmountInUsd: 30,
    winAmountInUsd: 2100,
    multiplier: 70,
    gameImageUrl: GAME_THUMB,
    gameSlug: "gates-of-olympus",
  },
  {
    id: 3,
    username: "A*****X",
    betAmountInUsd: 300,
    winAmountInUsd: 9600,
    multiplier: 32,
    gameImageUrl: GAME_THUMB,
    gameSlug: "miss-wildfire",
  },
  {
    id: 4,
    username: "M*****K",
    betAmountInUsd: 100,
    winAmountInUsd: 15000,
    multiplier: 150,
    gameImageUrl: GAME_THUMB,
    gameSlug: "sugar-rush",
  },
  {
    id: 5,
    username: "S*****A",
    betAmountInUsd: 50,
    winAmountInUsd: 4500,
    multiplier: 90,
    gameImageUrl: GAME_THUMB,
    gameSlug: "sweet-bonanza",
  },
  {
    id: 6,
    username: "D*****E",
    betAmountInUsd: 200,
    winAmountInUsd: 12000,
    multiplier: 60,
    gameImageUrl: GAME_THUMB,
    gameSlug: "big-bass-bonanza",
  },
  {
    id: 7,
    username: "L*****Y",
    betAmountInUsd: 75,
    winAmountInUsd: 8250,
    multiplier: 110,
    gameImageUrl: GAME_THUMB,
    gameSlug: "the-dog-house",
  },
  {
    id: 8,
    username: "R*****O",
    betAmountInUsd: 500,
    winAmountInUsd: 25000,
    multiplier: 50,
    gameImageUrl: GAME_THUMB,
    gameSlug: "fire-stampede",
  },
  {
    id: 9,
    username: "T*****S",
    betAmountInUsd: 150,
    winAmountInUsd: 6750,
    multiplier: 45,
    gameImageUrl: GAME_THUMB,
    gameSlug: "le-cowboy",
  },
  {
    id: 10,
    username: "K*****N",
    betAmountInUsd: 400,
    winAmountInUsd: 20000,
    multiplier: 50,
    gameImageUrl: GAME_THUMB,
    gameSlug: "zeus-hades",
  },
];

const BigWinsTicker: FC = async () => {
  const res = await gamesService.getRecentBigWins(30);
  const apiWins = res.ok && res.data ? res.data : [];
  const wins = apiWins.length > 0 ? apiWins : MOCK_WINS;

  if (wins.length === 0) return null;

  return (
    <section className="relative rounded-[16px] md:rounded-[22px] py-4 md:py-[18px] md:pl-[18px] md:border md:border-[#1F2432]">
      {/* Background image with overlay */}
      <div className="absolute inset-0 overflow-hidden rounded-[16px] md:rounded-[22px]">
        <Image
          src="/icons/big-wins/bg.png"
          alt=""
          fill
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/60 md:bg-black/[0.59]" />
      </div>

      {/* Content */}
      <div className="relative">
        <BigWinsTickerClient initialWins={wins} />
      </div>
    </section>
  );
};

export default BigWinsTicker;
