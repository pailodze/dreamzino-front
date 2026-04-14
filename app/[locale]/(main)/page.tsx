import {Hero} from "@/shared/components/Hero/Hero";
import GameCategorySlider from "@/shared/components/GameCategorySlider/GameCategorySlider";
import HomeCategoryGrid from "@/shared/components/HomeCategoryGrid";
import {WelcomePackage} from "@/shared/components/WelcomePackage/WelcomePackage";
import MainPromotionWheel from "@/shared/components/MainPromotionWheel/MainPromotionWheel";
import MainPromotionCard from "@/shared/components/MainPromotionCard/MainPromotionCard";
import Providers from "@/shared/components/ProvidersSlider/Providers";
import {randomizerService} from "@/shared/services/randomizer.service";
import LandingPageTracker from "@/shared/components/LandingPageTracker/LandingPageTracker";
import {getCachedUser, getCachedDailyWagerProgress} from "@/shared/api/cached-data";
import {FC} from "react";
import {cookies} from "next/headers";
import {getCookieName} from "@/shared/utils/get-cookie-name/get-cookie-name";
import {baseFetch} from "@/shared/api/base/base-fetch";
import {redirect} from "@/i18n/navigation";
import type {IVerificationRewardStep} from "@/shared/types/interfaces/verification-reward-step.interface";
import type {IGameCategory} from "@/shared/types/interfaces/game-category.interface";

interface IParams {
    locale: string;
}

interface ISearchParams {
    invite?: string;
}

const LandingPage: FC<{ searchParams: Promise<ISearchParams>, params: Promise<IParams> }> = async (props) => {
    const [searchParams, cookieStore, params] = await Promise.all([props.searchParams, cookies(), props.params]);
    const { invite } = searchParams;
    const { locale } = params;
    // Only run invite code checks when ?invite= param is present
    if (invite) {
        const accessToken = cookieStore.get(getCookieName("accessToken"))?.value;
        if (accessToken) {
            const res = await baseFetch<unknown[]>("user/verification-rewards");
            if (res.ok && res.data && Array.isArray(res.data) && res.data.length > 0) {
                redirect({ href: "/cosmic-casino", locale });
            }
        } else {
            const res = await baseFetch<{ valid: boolean }>(`invite-codes/${invite}/validate`);
            if (res.ok && res.data?.valid) {
                redirect({ href: "/cosmic-casino", locale });
            }
        }
    }

    const user = await getCachedUser();
    const [dailyWagerProgress, verificationRewards, categoryRes] = await Promise.all([
        user.data ? getCachedDailyWagerProgress() : { data: [] },
        user.data ? baseFetch<IVerificationRewardStep[]>("user/verification-rewards") : { data: [] },
        baseFetch<IGameCategory[]>("game-categories"),
    ]);
    const verificationSteps = (verificationRewards?.data && Array.isArray(verificationRewards.data) ? verificationRewards.data : []) as IVerificationRewardStep[];
    const hasJourney = verificationSteps.length > 0;
    const allowedSlugs = new Set((categoryRes?.data && Array.isArray(categoryRes.data) ? categoryRes.data : []).map(c => c.slug));

    return (
        <div className="flex flex-col w-full gap-10">
            <LandingPageTracker />
            <div className="relative left-1/2 right-1/2 -translate-x-1/2">
                <Hero user={user.data} hasJourney={hasJourney} verificationSteps={verificationSteps}/>
            </div>
            <div className="flex items-center justify-center px-4 md:px-8 lg:px-16 pb-10">
                <div className="flex flex-col gap-[40px] md:gap-12 lg:gap-14 max-w-content w-full">
                    <HomeCategoryGrid />
                    {allowedSlugs.has("hot-games-1") && <GameCategorySlider categoryName="hotGames" categorySlug="hot-games-1"
                                        categoryImageUrl="/icons/categories/hot.png"
                                        />}
                    <Providers/>
                    {/*<div className="block lg:hidden">*/}
                    {/*    <MainPromotionCard user={user.data} type="normal"/>*/}
                    {/*</div>*/}
                    {/*<div className="hidden lg:block">*/}
                    {/*    <MainPromotionWheel user={user.data}/>*/}
                    {/*</div>*/}
                    {allowedSlugs.has("slots") && <GameCategorySlider categoryName="slots" categorySlug="slots"
                                        categoryImageUrl="/icons/categories/slots.png"
                                       />}
                    {allowedSlugs.has("crash-games") && <GameCategorySlider categoryName="crashGames" categorySlug="crash-games"
                                        categoryImageUrl="/icons/categories/mini-games.png"
                                        />}
                    <WelcomePackage dailyWagerProgress={dailyWagerProgress.data} user={user.data}/>
                    {allowedSlugs.has("live-casino") && <GameCategorySlider categoryName="liveCasino" categorySlug="live-casino"
                                        categoryImageUrl="/icons/categories/live-casino.png"
                                        />}
                    {allowedSlugs.has("game-shows") && <GameCategorySlider categoryName="gameShows" categorySlug="game-shows"
                                        categoryImageUrl="/icons/categories/game-shows.png"
                                        />}

                </div>
            </div>
        </div>
    );
};

export default LandingPage;
