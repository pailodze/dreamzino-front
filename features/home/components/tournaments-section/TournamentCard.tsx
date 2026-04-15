import {FC} from "react";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {getTranslations} from "next-intl/server";
import {ITournament} from "@/types/tournament";
import {formatCurrency} from "@/lib/format-currency";

interface Props {
    tournament: ITournament;
}

const TournamentCard: FC<Props> = async ({tournament}) => {
    const t = await getTranslations("home");

    return (
        <Link
            href={`/tournaments/${tournament.slug}`}
            className="group relative flex flex-col justify-between h-[257px] rounded-[16px] overflow-hidden bg-[#1A1726] hover:bg-[#FFFFFF14] transition-colors p-5"
        >
            {tournament.image?.fileUrl && (
                <Image
                    src={tournament.image.fileUrl}
                    alt={tournament.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover opacity-40 group-hover:opacity-50 transition-opacity"
                />
            )}
            <div className="relative z-10 flex flex-col gap-2">
                <h3 className="font-gilroy font-bold text-[22px] leading-[28px] text-white max-w-[70%]">
                    {tournament.title}
                </h3>
                <span className="font-gilroy font-medium text-[14px] leading-[20px] text-[#F9F9F9B2]">
                    {tournament.participantCount} players
                </span>
            </div>
            <div className="relative z-10 flex items-end justify-between">
                <div className="flex flex-col gap-1">
                    <span className="font-gilroy font-medium text-[12px] leading-[16px] uppercase text-[#F9F9F9B2]">Prize Pool</span>
                    <span className="font-gilroy font-bold text-[28px] leading-[32px] text-primary">
                        {formatCurrency(tournament.prizeAmount)}
                    </span>
                </div>
                <span className="inline-flex items-center justify-center h-[40px] px-6 rounded-full bg-primary text-white font-gilroy font-semibold text-[14px] leading-[18px]">
                    {t("getBonus")}
                </span>
            </div>
        </Link>
    );
};

export default TournamentCard;
