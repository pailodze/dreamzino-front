import {FC} from "react";
import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import Image from "next/image";
import SectionHeader from "@/features/home/components/section-header";
import {CrownIcon} from "@/features/home/components/category-tabs/icons";

const GamificationCard: FC = async () => {
    const t = await getTranslations("home");

    return (
        <section>
            <SectionHeader
                title={t("gamification")}
                icon={<CrownIcon className="w-[18px] h-[18px]" />}
                viewAllHref="/cosmic-casino"
                viewAllLabel={t("viewAll")}
            />
            <div className="relative w-full overflow-hidden rounded-[16px] bg-[linear-gradient(135deg,#1A1726_0%,#2C1F4F_100%)]">
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_85%_20%,_rgba(70,102,255,0.25)_0%,_transparent_55%)]" />
                <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px">
                    <Row
                        title={t("rewardsClub")}
                        cta={t("viewAll")}
                        href="/cosmic-casino"
                        illustrationSrc="/icons/sidenav/missions.png"
                    />
                    <Row
                        title={t("gearUp")}
                        cta={t("shopNow")}
                        href="/store"
                        illustrationSrc="/icons/sidenav/store.png"
                    />
                </div>
            </div>
        </section>
    );
};

interface RowProps {
    title: string;
    cta: string;
    href: string;
    illustrationSrc: string;
}

const Row: FC<RowProps> = ({title, cta, href, illustrationSrc}) => (
    <Link
        href={href}
        className="group relative flex items-center justify-between p-5 md:p-6 bg-[#FFFFFF05] hover:bg-[#FFFFFF0A] transition-colors min-h-[120px]"
    >
        <div className="flex flex-col gap-3 max-w-[60%] z-10">
            <h3 className="font-gilroy font-bold text-[18px] leading-[24px] text-white">{title}</h3>
            <span className="inline-flex items-center justify-center w-fit h-[34px] px-4 rounded-full bg-[#FFFFFF14] group-hover:bg-[#FFFFFF1F] transition-colors font-gilroy font-semibold text-[12px] leading-[18px] text-white">
                {cta}
            </span>
        </div>
        <Image
            src={illustrationSrc}
            alt=""
            width={88}
            height={88}
            className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none object-contain w-[88px] h-[88px]"
        />
    </Link>
);

export default GamificationCard;
