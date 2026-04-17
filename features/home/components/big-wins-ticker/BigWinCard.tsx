"use client";
import { FC } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { IRecentBigWin } from "@/types/recent-big-win";
import useAuthStore from "@/store/auth";
import { useDialog } from "@/features/dialogs/hooks/use-dialog";
import { DialogsEnum } from "@/types/dialogs";

interface Props {
  win: IRecentBigWin;
}

const formatGameName = (slug: string) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const BigWinCard: FC<Props> = ({ win }) => {
  const isAuthorized = useAuthStore((s) => s.isAuthorized);
  const { open } = useDialog();

  const onClick = (e: React.MouseEvent) => {
    if (!isAuthorized) {
      e.preventDefault();
      open(DialogsEnum.AuthDialog, { authType: "sign-in" });
    }
  };

  return (
    <Link
      href={win.gameSlug ? `/game/${win.gameSlug}` : "/"}
      onClick={onClick}
      className="flex items-center h-[64px] bg-[#1F2432] md:bg-[#151822] md:border md:border-[#1F2432] rounded-[16px] shrink-0 min-w-[292px] hover:brightness-110 transition-all"
    >
      <div className="relative w-[59px] h-[64px] rounded-l-[15px] overflow-hidden shrink-0">
        <Image
          src={win.gameImageUrl}
          alt={win.gameSlug}
          fill
          sizes="59px"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-[2px] pl-3 min-w-0 font-montserrat font-semibold text-[14px]">
        <span className="leading-[21px] text-white/[0.67] truncate w-[130px]">
          {win.username}
        </span>
        <span className="leading-[21px] text-white/[0.87] truncate w-[130px]">
          {formatGameName(win.gameSlug)}
        </span>
      </div>
      <div className="flex flex-col ml-auto pr-3 shrink-0 whitespace-nowrap">
        <div className="flex items-center gap-1 font-alexandria font-bold text-[16px] leading-[24px] text-white">
          <span>$</span>
          <span>{Math.round(win.winAmountInUsd).toLocaleString("en-US").replace(/,/g, " ")}</span>
        </div>
        <div className="flex items-center gap-1 font-montserrat font-semibold text-[14px] leading-[21px]">
          <span className="text-white/[0.67]">{Math.round(win.betAmountInUsd)}</span>
          <span className="text-white">X</span>
          <span className="text-white">{win.multiplier}</span>
        </div>
      </div>
    </Link>
  );
};

export default BigWinCard;
