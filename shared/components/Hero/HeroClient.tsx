"use client";
import { useState, useEffect, CSSProperties, ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import useDotButton from "@/shared/hooks/use-dot-button/use-dot-button.hook";
import HeroCarouselItem from "./components/HeroCarouselItem/HeroCarouselItem";
import HeroCarouselItemSlots from "./components/HeroCarouselItemSlots/HeroCarouselItemSlots";
import SeamlessKycCarouselItem from "./components/SeamlessKycCarouselItem/SeamlessKycCarouselItem";
import CrashGamesCarouselItem from "./components/CrashGamesCarouselItem/CrashGamesCarouselItem";
import TelegramCarouselItem from "./components/TelegramCarouselItem/TelegramCarouselItem";
import DepositBonusCarouselItem from "./components/DepositBonusCarouselItem/DepositBonusCarouselItem";
import TrustpilotCarouselItem from "./components/TrustpilotCarouselItem/TrustpilotCarouselItem";
import HeroCarouselItemFlipped from "./components/HeroCarouselItemFlipped/HeroCarouselItemFlipped";
import SlotCashbackCarouselItem from "./components/SlotCashbackCarouselItem/SlotCashbackCarouselItem";
import VerificationBonusCarouselItem from "./components/VerificationBonusCarouselItem/VerificationBonusCarouselItem";
import ImageBanner from "./components/ImageBanner/ImageBanner";
import JourneyBanner from "@/shared/components/JourneyBanner/JourneyBanner";
import DotButton from "@/shared/components/DoButtonProps/DoButtonProps";
import { Skeleton } from "@heroui/skeleton";
import MainPromotionSliderItem from "./MainPromotionSliderItem/MainPromotionSliderItem";
import CashbackPromotionCard from "./CashbackPromotionCard/CashbackPromotionCard";
import { IUser } from "@/shared/types/interfaces/user.interface";
import type { IVerificationRewardStep } from "@/shared/types/interfaces/verification-reward-step.interface";
import {
  type HeroBannerPublic,
  BannerType,
  ComponentKey,
} from "@/shared/services/hero-banner.service";
import type { HeroBackground } from "./hero-backgrounds";

interface BannerConfig {
  component: (user: IUser) => ReactNode;
}

const BANNER_CONFIG: Record<ComponentKey, BannerConfig> = {
  [ComponentKey.STARTER_PACK]: { component: (user) => <HeroCarouselItem user={user} /> },
  [ComponentKey.STARTER_PACK_FLIPPED]: { component: (user) => <HeroCarouselItemFlipped user={user} /> },
  [ComponentKey.WHEEL]: { component: (user) => <MainPromotionSliderItem user={user} /> },
  [ComponentKey.SLOTS]: { component: (user) => <HeroCarouselItemSlots user={user} /> },
  [ComponentKey.CASHBACK]: { component: (user) => <CashbackPromotionCard user={user} /> },
  [ComponentKey.SEAMLESS_KYC]: { component: (user) => <SeamlessKycCarouselItem user={user} /> },
  [ComponentKey.CRASH_GAMES]: { component: (user) => <CrashGamesCarouselItem user={user} /> },
  [ComponentKey.TELEGRAM]: { component: (user) => <TelegramCarouselItem user={user} /> },
  [ComponentKey.DEPOSIT_BONUS]: { component: (user) => <DepositBonusCarouselItem user={user} /> },
  [ComponentKey.VERIFICATION_BONUS]: { component: (user) => <VerificationBonusCarouselItem user={user} /> },
  [ComponentKey.TRUSTPILOT]: { component: (user) => <TrustpilotCarouselItem user={user} /> },
  [ComponentKey.SLOT_CASHBACK]: { component: (user) => <SlotCashbackCarouselItem user={user} /> },
  [ComponentKey.WAGER]: { component: () => null },
};

export interface HeroClientProps {
  user: IUser;
  banners: HeroBannerPublic[];
  backgrounds: HeroBackground[];
  hasJourney?: boolean;
  verificationSteps?: IVerificationRewardStep[];
}

export const HeroClient = ({
  user,
  banners,
  backgrounds,
  hasJourney = false,
  verificationSteps = [],
}: HeroClientProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    []
  );
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const backgroundIndex = selectedIndex ?? 0;

  const getLayerStyle = (background: string): CSSProperties => ({
    backgroundImage: `
      linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 74.74%),
      linear-gradient(360deg, #040014 2.95%, rgba(4, 0, 20, 0) 49.85%),
      url(${background})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  });

  const loading = banners.length === 0;

  return (
    <section className="relative w-full min-h-[280px] md:min-h-[360px] overflow-hidden mt-[-75px] pt-[75px] md:-mt-1 md:pt-[44px]">
      <div className="absolute left-0 -bottom-1 right-0 top-[-140px] sm:top-[-160px] md:top-0 z-0">
        {/* Mobile backgrounds */}
        <div className="block md:hidden">
          {backgrounds.map((bg, idx) => (
            <div
              key={bg.mobile + idx}
              className={`absolute inset-0 transition-all duration-[900ms] ease-out will-change-transform ${
                backgroundIndex === idx
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
              style={getLayerStyle(bg.mobile)}
            />
          ))}
        </div>
        {/* Desktop backgrounds */}
        <div className="hidden md:block">
          {backgrounds.map((bg, idx) => (
            <div
              key={bg.desktop + idx}
              className={`absolute inset-0 transition-all duration-[900ms] ease-out will-change-transform ${
                backgroundIndex === idx
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
              style={getLayerStyle(bg.desktop)}
            />
          ))}
        </div>
      </div>
      <div className="absolute inset-0 md:hidden pointer-events-none bg-[radial-gradient(circle_at_top,_rgba(5,9,22,0.95)_0%,_rgba(5,9,22,0.55)_35%,_rgba(5,9,22,0.1)_70%)] z-[1]" />
      <div className="relative w-full px-4 md:px-8 lg:px-16 z-[2]">
        <div className="relative w-full max-w-content mx-auto rounded-[12px]">
          <div className="relative flex flex-col w-full pb-4">
            {loading ? (
              <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-[12px] w-full h-[176px] md:h-[323px]" />
            ) : (
              <div
                className="overflow-x-clip overflow-y-visible -ml-4 h-[176px] md:h-[323px]"
                ref={mounted ? emblaRef : undefined}
              >
                <div className="flex">
                  {hasJourney && (
                    <div className="flex-[0_0_100%] flex-shrink-0 pl-4">
                      <JourneyBanner steps={verificationSteps} />
                    </div>
                  )}
                  {banners.map((banner) => {
                    const content =
                      banner.bannerType === BannerType.COMPONENT &&
                      banner.componentKey
                        ? BANNER_CONFIG[banner.componentKey]?.component(user)
                        : <ImageBanner banner={banner} />;

                    if (!content) return null;

                    return (
                      <div
                        key={`${banner.bannerType}-${
                          banner.componentKey || banner.position
                        }`}
                        className="flex-[0_0_100%] flex-shrink-0 pl-4"
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="flex mt-[16px] justify-center h-[8px]">
              {scrollSnaps?.length ? (
                scrollSnaps.map((_, idx) => (
                  <DotButton
                    key={idx}
                    selected={selectedIndex === idx}
                    onClick={() => onDotButtonClick(idx)}
                  />
                ))
              ) : (
                <div className="flex gap-1">
                  <Skeleton className="w-4 h-2 rounded-full" />
                  <Skeleton className="w-2 h-2 rounded-full" />
                  <Skeleton className="w-2 h-2 rounded-full" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroClient;
