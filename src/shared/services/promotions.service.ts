import {baseFetch} from "@/shared/api/base/base-fetch";
import {IPromotion} from "@/shared/types/interfaces/promotion.interface";

class PromotionsService {
    public async getPromotions(
        lang: string,
        home?: boolean,
        promotions?: boolean,
    ) {
        const queryParams = new URLSearchParams();

        if (typeof home !== "undefined") {
            queryParams.append("home", String(home));
        }

        if (typeof promotions !== "undefined") {
            queryParams.append("promotions", String(promotions));
        }

        return await baseFetch<IPromotion[]>(`promotions?${queryParams.toString()}`, {
            headers: {Locale: lang},
        });
    }

    public async getPromotion(slug: string, locale: string) {
        return await baseFetch<IPromotion>(`promotions/${slug}`, {
            headers: {Locale: locale},
        });
    }

    public async getRelatedPromotions(slug: string, locale: string) {
        return await baseFetch<IPromotion[]>(`promotions/${slug}/related`, {
            headers: {Locale: locale},
        });
    }
}

export const promotionsService = new PromotionsService();
