import CosmicCasinoClient from "./CosmicCasinoClient";
import {cookies} from "next/headers";
import {getCookieName} from "@/shared/utils/get-cookie-name/get-cookie-name";
import {baseFetch} from "@/shared/api/base/base-fetch";
import {redirect} from "@/i18n/navigation";
import {FC} from "react";

interface IParams {
    locale: string;
}

interface ISearchParams {
    invite?: string;
}

const CosmicCasinoPage: FC<{ searchParams: Promise<ISearchParams>, params: Promise<IParams> }> = async (props) => {
    const [searchParams, cookieStore, params] = await Promise.all([props.searchParams, cookies(), props.params]);
    const invite = searchParams.invite || cookieStore.get("invite_code")?.value;
    const { locale } = params;

    const accessToken = cookieStore.get(getCookieName("accessToken"))?.value;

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
