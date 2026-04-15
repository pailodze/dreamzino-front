import {FC} from "react";
import {getTranslations} from "next-intl/server";
import {gamesService} from "@/features/game/services/game";
import SectionHeader from "@/features/home/components/section-header";
import {FireIcon} from "@/features/home/components/category-tabs/icons";
import BigWinsTickerClient from "./BigWinsTickerClient";

const BigWinsTicker: FC = async () => {
    const t = await getTranslations("home");
    const res = await gamesService.getRecentBigWins(30);
    const wins = (res.ok && res.data) ? res.data : [];

    if (wins.length === 0) return null;

    return (
        <section>
            <SectionHeader title={t("bigWins")} icon={<FireIcon className="w-[18px] h-[18px]" />} />
            <BigWinsTickerClient initialWins={wins} />
        </section>
    );
};

export default BigWinsTicker;
