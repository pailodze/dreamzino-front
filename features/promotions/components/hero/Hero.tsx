import { getHeroBanners } from "@/features/promotions/services/hero-banner";
import { HeroClient } from "./HeroClient";
import { computeBackgrounds } from "./hero-backgrounds";
import { IUser } from "@/types/user";
import type { IVerificationRewardStep } from "@/types/verification-reward-step";

interface Props {
  user: IUser;
  hasJourney?: boolean;
  verificationSteps?: IVerificationRewardStep[];
  categorySlug?: string;
}

export const Hero = async ({
  user,
  hasJourney = false,
  verificationSteps = [],
  categorySlug,
}: Props) => {
  const banners = await getHeroBanners(categorySlug);
  const backgrounds = computeBackgrounds(banners, hasJourney);

  return (
    <>
      {/* Server-rendered preload images — in HTML before client hydration */}
      {backgrounds[0] && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgrounds[0].mobile}
            alt=""
            fetchPriority="high"
            className="hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgrounds[0].desktop}
            alt=""
            fetchPriority="high"
            className="hidden"
          />
        </>
      )}
      <HeroClient
        user={user}
        banners={banners}
        backgrounds={backgrounds}
        hasJourney={hasJourney}
        verificationSteps={verificationSteps}
      />
    </>
  );
};

export default Hero;
