import CosmicCasinoClient from "@/features/cosmic-casino/CosmicCasinoClient";
import {cookies} from "next/headers";
import {getCookieName} from "@/lib/get-cookie-name";
import {baseFetch} from "@/lib/base-fetch";
import {redirect} from "@/i18n/navigation";
import {FC} from "react";
import {COOKIE_NAMES} from "@/config";

interface IParams {
    locale: string;
}

interface ISearchParams {
    invite?: string;
}

const CosmicCasinoPage: FC<{ searchParams: Promise<ISearchParams>, params: Promise<IParams> }> = async (props) => {
    const [searchParams, cookieStore, params] = await Promise.all([props.searchParams, cookies(), props.params]);
    const invite = searchParams.invite || cookieStore.get(COOKIE_NAMES.InviteCode)?.value;
    const { locale } = params;

    const accessToken = cookieStore.get(getCookieName(COOKIE_NAMES.AccessToken))?.value;

    if (accessToken) {
        // Try new Journey API first, fall back to old verification rewards
        const journeyRes = await baseFetch<{ steps?: unknown[] }>("user/journey");
        if (journeyRes.ok && journeyRes.data?.steps && Array.isArray(journeyRes.data.steps) && journeyRes.data.steps.length > 0) {
            // Journey API has data — allow access
        } else {
            const res = await baseFetch<unknown[]>("user/verification-rewards");
            if (!res.ok || !res.data || !Array.isArray(res.data) || res.data.length === 0) {
                redirect({ href: "/", locale });
            }
        }
    } else {
        if (!invite) {
            redirect({ href: "/", locale });
        }
        const res = await baseFetch<{ valid: boolean }>(`invite-codes/${invite}/validate`);
        if (!res.ok || !res.data?.valid) {
            redirect({ href: "/", locale });
        }
    }

    return <CosmicCasinoClient/>;
};

export default CosmicCasinoPage;
