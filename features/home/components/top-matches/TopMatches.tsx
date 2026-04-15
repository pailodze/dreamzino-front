import {FC} from "react";
import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import SectionHeader from "@/features/home/components/section-header";
import {SoccerIcon} from "@/features/home/components/category-tabs/icons";

interface MatchTile {
    title: string;
    backgroundColor: string;
    href: string;
}

const TILES: MatchTile[] = [
    {title: "Sports", backgroundColor: "linear-gradient(135deg, #1A1726 0%, #2C1F4F 100%)", href: "/sports"},
    {title: "Live Sports", backgroundColor: "linear-gradient(135deg, #1A1726 0%, #4F1F2C 100%)", href: "/sports/live"},
];

const TopMatches: FC = async () => {
    const t = await getTranslations("home");

    return (
        <section>
            <SectionHeader
                title={t("topMatches")}
                icon={<SoccerIcon className="w-[18px] h-[18px]" />}
                viewAllHref="/sports"
                viewAllLabel={t("viewAll")}
                count={TILES.length}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {TILES.map((tile) => (
                    <Link
                        key={tile.href}
                        href={tile.href}
                        style={{background: tile.backgroundColor}}
                        className="flex items-end p-4 h-[139px] rounded-[12px] hover:brightness-110 transition-all"
                    >
                        <span className="font-gilroy font-bold text-[18px] leading-[24px] text-white">{tile.title}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default TopMatches;
