import {FC} from "react";
import {getTranslations} from "next-intl/server";
import {tournamentsService} from "@/features/tournaments/services/tournaments";
import {TournamentStatusEnum} from "@/types/enums/tournament-status";
import SectionHeader from "@/features/home/components/section-header";
import {TrophyIcon} from "@/features/home/components/category-tabs/icons";
import TournamentCard from "./TournamentCard";

const TournamentsSection: FC = async () => {
    const t = await getTranslations("home");
    const res = await tournamentsService.getTournaments(TournamentStatusEnum.Active);
    const tournaments = (res.ok && res.data) ? res.data.slice(0, 2) : [];

    if (tournaments.length === 0) return null;

    return (
        <section>
            <SectionHeader
                title={t("tournaments")}
                icon={<TrophyIcon className="w-[18px] h-[18px]" />}
                viewAllHref="/tournaments"
                viewAllLabel={t("viewAll")}
                count={tournaments.length}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tournaments.map((tournament) => (
                    <TournamentCard key={tournament.slug} tournament={tournament} />
                ))}
            </div>
        </section>
    );
};

export default TournamentsSection;
