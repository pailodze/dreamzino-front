import { Hero } from "@/features/promotions/components/hero/Hero";
import GameCategorySlider from "@/features/game/components/game-category-slider/GameCategorySlider";
import Providers from "@/features/game/components/providers-slider/Providers";
import LandingPageTracker from "@/components/common/landing-page-tracker/LandingPageTracker";
import CategoryTabs from "@/features/home/components/category-tabs";
import GamificationCard from "@/features/home/components/gamification-card";
import BigWinsTicker from "@/features/home/components/big-wins-ticker";
import PromoCardsRow from "@/features/home/components/promo-cards-row";
import TopMatches from "@/features/home/components/top-matches";
import TournamentsSection from "@/features/home/components/tournaments-section";
import {
  FireIcon,
  SoccerIcon,
} from "@/features/home/components/category-tabs/icons";
import { getCachedUser } from "@/lib/cached-data";
import { FC } from "react";
import { cookies } from "next/headers";
import { getCookieName } from "@/lib/get-cookie-name";
import { baseFetch } from "@/lib/base-fetch";
import { redirect } from "@/i18n/navigation";
import type { IVerificationRewardStep } from "@/types/verification-reward-step";
import type { IGameCategory } from "@/types/game-category";

interface IParams {
  locale: string;
}

interface ISearchParams {
  invite?: string;
}

const LandingPage: FC<{
  searchParams: Promise<ISearchParams>;
  params: Promise<IParams>;
}> = async (props) => {
  const [searchParams, cookieStore, params] = await Promise.all([
    props.searchParams,
    cookies(),
    props.params,
  ]);
  const { invite } = searchParams;
  const { locale } = params;

  if (invite) {
    const accessToken = cookieStore.get(getCookieName("accessToken"))?.value;
    if (accessToken) {
      const res = await baseFetch<unknown[]>("user/verification-rewards");
      if (
        res.ok &&
        res.data &&
        Array.isArray(res.data) &&
        res.data.length > 0
      ) {
        redirect({ href: "/cosmic-casino", locale });
      }
    } else {
      const res = await baseFetch<{ valid: boolean }>(
        `invite-codes/${invite}/validate`,
      );
      if (res.ok && res.data?.valid) {
        redirect({ href: "/cosmic-casino", locale });
      }
    }
  }

  const user = await getCachedUser();
  const [verificationRewards, categoryRes] = await Promise.all([
    user.data
      ? baseFetch<IVerificationRewardStep[]>("user/verification-rewards")
      : { data: [] },
    baseFetch<IGameCategory[]>("game-categories"),
  ]);
  const verificationSteps = (
    verificationRewards?.data && Array.isArray(verificationRewards.data)
      ? verificationRewards.data
      : []
  ) as IVerificationRewardStep[];
  const allowedSlugs = new Set(
    (categoryRes?.data && Array.isArray(categoryRes.data)
      ? categoryRes.data
      : []
    ).map((c) => c.slug),
  );

  return (
    <div className="flex flex-col w-full">
      <LandingPageTracker />
      <div className="relative left-1/2 right-1/2 -translate-x-1/2">
        <Hero user={user.data} />
      </div>
      <div className="flex items-center justify-center px-3 md:px-[8px] lg:px-[18px] pb-10 pt-4 md:pt-6">
        <div className="flex flex-col gap-8 md:gap-10 lg:gap-12 max-w-content w-full">
          <CategoryTabs />
          {allowedSlugs.has("hot-games-1") && (
            <GameCategorySlider
              categoryName="popular"
              categorySlug="hot-games-1"
              categoryImageUrl="/icons/categories/hot.png"
            />
          )}
          <GamificationCard />
          {allowedSlugs.has("slots") && (
            <GameCategorySlider
              categoryName="newSlots"
              categorySlug="slots"
              categoryImageUrl="/icons/categories/slots.png"
            />
          )}
          {allowedSlugs.has("live-casino") && (
            <GameCategorySlider
              categoryName="liveCasino"
              categorySlug="live-casino"
              categoryImageUrl="/icons/categories/live-casino.png"
            />
          )}
          <BigWinsTicker />
          <PromoCardsRow
            headingKey="hotPromo"
            filter="casino"
            icon={<FireIcon className="w-[18px] h-[18px]" />}
          />
          <TopMatches />
          <PromoCardsRow
            headingKey="sportsPromotions"
            filter="sports"
            icon={<SoccerIcon className="w-[18px] h-[18px]" />}
          />
          {allowedSlugs.has("crash-games") && (
            <GameCategorySlider
              categoryName="miniGames"
              categorySlug="crash-games"
              categoryImageUrl="/icons/categories/mini-games.png"
            />
          )}
          <TournamentsSection />
          <Providers />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
