import {FC, ReactNode} from "react";
import {getTranslations, getLocale} from "next-intl/server";
import {promotionsService} from "@/features/promotions/services/promotions";
import {PromotionTypeEnum} from "@/types/enums/promotion-type";
import {IPromotion} from "@/types/promotion";
import SectionHeader from "@/features/home/components/section-header";
import PromoCard from "./PromoCard";

interface Props {
    headingKey: string;
    icon?: ReactNode;
    filter: "casino" | "sports";
    viewAllHref?: string;
}

const matchFilter = (promo: IPromotion, filter: Props["filter"]) =>
    filter === "sports"
        ? promo.action === PromotionTypeEnum.Sport
        : promo.action !== PromotionTypeEnum.Sport;

const PromoCardsRow: FC<Props> = async ({headingKey, icon, filter, viewAllHref = "/promotions"}) => {
    const [t, locale] = await Promise.all([
        getTranslations("home"),
        getLocale(),
    ]);
    const res = await promotionsService.getPromotions(locale, true);

    const all = (res.ok && res.data) ? res.data : [];
    const items = all.filter((p) => matchFilter(p, filter)).slice(0, 2);

    if (items.length === 0) return null;

    return (
        <section>
            <SectionHeader title={t(headingKey)} icon={icon} viewAllHref={viewAllHref} viewAllLabel={t("viewAll")} count={items.length} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {items.map((promo) => (
                    <PromoCard key={promo.slug} promotion={promo} />
                ))}
            </div>
        </section>
    );
};

export default PromoCardsRow;
