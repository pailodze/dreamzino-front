import {Hero} from "@/features/promotions/components/hero/Hero";
import GameCategorySlider from "@/features/game/components/game-category-slider/GameCategorySlider";
import HomeCategoryGrid from "@/features/home/components/home-category-grid";
import {WelcomePackage} from "@/features/promotions/components/welcome-package/WelcomePackage";
import MainPromotionWheel from "@/features/promotions/components/main-promotion-wheel/MainPromotionWheel";
import MainPromotionCard from "@/features/promotions/components/main-promotion-card/MainPromotionCard";
import Providers from "@/features/game/components/providers-slider/Providers";
import {randomizerService} from "@/features/wheel/services/randomizer";
import LandingPageTracker from "@/components/common/landing-page-tracker/LandingPageTracker";
import {getCachedUser, getCachedDailyWagerProgress} from "@/lib/cached-data";
import {FC} from "react";
import {cookies} from "next/headers";
import {getCookieName} from "@/lib/get-cookie-name";
import {baseFetch} from "@/lib/base-fetch";
import {redirect} from "@/i18n/navigation";
import type {IVerificationRewardStep} from "@/types/verification-reward-step";
import type {IGameCategory} from "@/types/game-category";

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
