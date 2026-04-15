import {FC} from "react";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {IPromotion} from "@/types/promotion";
import {PromotionTypeEnum} from "@/types/enums/promotion-type";
import {getTranslations} from "next-intl/server";

interface Props {
    promotion: IPromotion;
}

const buildHref = (promo: IPromotion): string => {
    switch (promo.action) {
        case PromotionTypeEnum.Tournament:
            return `/tournaments/${promo.actionValue}`;
        case PromotionTypeEnum.Sport:
            return "/sports";
        case PromotionTypeEnum.Link:
        default:
            return promo.actionValue || `/promotions/${promo.slug}`;
    }
};

const PromoCard: FC<Props> = async ({promotion}) => {
    const t = await getTranslations("home");
    const href = buildHref(promotion);

    return (
        <Link
            href={href}
            className="group relative flex flex-col justify-between h-[153px] p-4 rounded-[12px] overflow-hidden bg-[#1A1726] hover:bg-[#FFFFFF14] transition-colors"
        >
            {promotion.image?.fileUrl && (
                <Image
                    src={promotion.image.fileUrl}
                    alt={promotion.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 327px"
                    className="object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                />
            )}
            <div className="relative z-10 flex flex-col gap-2 max-w-[60%]">
                {promotion.imageTitle && (
                    <span className="inline-flex items-center w-fit h-[20px] px-1.5 rounded-[4px] bg-primary/30 font-gilroy font-semibold text-[10px] leading-[12px] uppercase text-white">
                        {promotion.imageTitle}
                    </span>
                )}
                <h3 className="font-gilroy font-bold text-[16px] leading-[20px] text-white line-clamp-2">
                    {promotion.title}
                </h3>
            </div>
            <div className="relative z-10 flex items-center gap-2">
                <span className="inline-flex items-center justify-center h-[38px] px-4 rounded-full bg-primary text-white font-gilroy font-semibold text-[12px] leading-[18px]">
                    {promotion.buttonLabel || t("getBonus")}
                </span>
                <span className="inline-flex items-center justify-center h-[38px] px-4 rounded-full bg-[#FFFFFF14] text-white font-gilroy font-semibold text-[12px] leading-[18px]">
                    {t("more")}
                </span>
            </div>
        </Link>
    );
};

export default PromoCard;
