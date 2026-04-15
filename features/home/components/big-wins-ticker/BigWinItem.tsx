"use client";
import {FC} from "react";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {IRecentBigWin} from "@/types/recent-big-win";
import {formatCurrency} from "@/lib/format-currency";
import useAuthStore from "@/store/auth";
import {useDialog} from "@/features/dialogs/hooks/use-dialog";
import {DialogsEnum} from "@/types/dialogs";

interface Props {
    win: IRecentBigWin;
}

const BigWinItem: FC<Props> = ({win}) => {
    const isAuthorized = useAuthStore((state) => state.isAuthorized);
    const {open} = useDialog();

    const onClick = (e: React.MouseEvent) => {
        if (!isAuthorized) {
            e.preventDefault();
            e.stopPropagation();
            open(DialogsEnum.AuthDialog, {authType: "sign-in"});
        }
    };

    return (
        <Link
            href={win.gameSlug ? `/game/${win.gameSlug}` : "/"}
            onClick={onClick}
            className="flex items-center gap-3 h-[64px] rounded-[12px] bg-[#1A1726] hover:bg-[#FFFFFF14] transition-colors p-1.5"
        >
            <div className="relative w-[51px] h-[52px] rounded-[8px] overflow-hidden flex-shrink-0">
                <Image src={win.gameImageUrl} alt={win.gameSlug} fill sizes="51px" className="object-cover" />
            </div>
            <div className="flex flex-col min-w-0 flex-1">
                <span className="font-gilroy font-semibold text-[14px] leading-[18px] text-white truncate">{win.username}</span>
                <span className="font-gilroy font-medium text-[12px] leading-[16px] text-[#F9F9F9B2] truncate">{win.gameSlug}</span>
            </div>
            <div className="flex flex-col items-end gap-0.5 pr-2 flex-shrink-0">
                <span className="font-gilroy font-bold text-[14px] leading-[18px] text-greens">{formatCurrency(win.winAmountInUsd)}</span>
                <div className="flex items-center gap-1 font-gilroy font-medium text-[11px] leading-[14px] text-[#F9F9F9B2]">
                    <span>{formatCurrency(win.betAmountInUsd)}</span>
                    <span>×{win.multiplier}</span>
                </div>
            </div>
        </Link>
    );
};

export default BigWinItem;
