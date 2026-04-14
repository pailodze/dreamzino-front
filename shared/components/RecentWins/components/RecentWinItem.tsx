'use client'
import Image from "next/image";
import { formatCurrency } from "@/shared/helpers/format-currency";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useDialog } from "@/shared/hooks/use-dialog/use-dialog.hook";
import { DialogsEnum } from "@/shared/utils/dialog-manager/types/enums/dialogs-enum";
import useAuthStore from "@/shared/stores/auth.store";

interface RecentWinItemProps {
    gameImage: string;
    multiplier: string;
    username: string;
    betAmount: number;
    winAmount: number;
    gameSlug?: string;
}

const RecentWinItem = ({
    gameImage,
    multiplier,
    username,
    betAmount,
    winAmount,
    gameSlug,
}: RecentWinItemProps) => {
    const t = useTranslations('games');
    const { open } = useDialog();
    const isAuthorized = useAuthStore((state) => state.isAuthorized);

    const handleClick = (e: React.MouseEvent) => {
        if (!isAuthorized) {
            e.preventDefault();
            e.stopPropagation();
            open(DialogsEnum.AuthDialog, { authType: 'sign-in' });
        }
    };

    const content = (
        <div className="flex flex-col gap-1 items-center w-full">
            {/* Game Image Container */}
            <div className="relative w-full rounded-t-[8px] rounded-b-[4px] overflow-hidden">
                <Image
                    src={gameImage}
                    alt="Game"
                    width={297}
                    height={193}
                    className="object-cover w-full aspect-[297/193]"
                />

                <div className="absolute bottom-[3px] left-[3.42px] right-[3.42px] flex items-center justify-center px-1 py-[2px] h-[16px] rounded-[5px] bg-white/8 backdrop-blur-[10px]">
                    <p className="text-[10px] font-semibold text-white/60 text-center truncate w-full">
                        {username}
                    </p>
                </div>
            </div>

            <div className="w-full flex flex-col gap-[2px] p-[6px] rounded-t-[4px] rounded-b-[8px] bg-elevation">
                <div className="flex items-center justify-between w-full">
                    <p className="text-[10px] text-white/60 font-normal capitalize">{t('bet')}</p>
                    <p className="text-[10px] text-white/60 font-normal">{formatCurrency(betAmount)}</p>
                </div>
                <div className="flex items-center justify-between w-full">
                    <p className="text-[10px] text-white/60 font-normal capitalize">{t('win')}</p>
                    <p className="text-[10px] text-greens font-semibold">{formatCurrency(winAmount)}</p>
                </div>
            </div>
        </div>
    );

    if (!gameSlug) {
        return content;
    }

    return (
        <Link href={`/game/${gameSlug}`} onClick={handleClick}>
            {content}
        </Link>
    );
}

export default RecentWinItem;
