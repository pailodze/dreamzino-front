"use client";
import { useState, useEffect, ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import useDotButton from "@/features/game/hooks/use-dot-button";
import DepositBonusCarouselItem from "./DepositBonusCarouselItem";
import ImageBanner from "./ImageBanner";
import DotButton from "@/components/ui/dot-button/DotButton";
import { Skeleton } from "@heroui/skeleton";
import { IUser } from "@/types/user";
import {
  type HeroBannerPublic,
  BannerType,
  ComponentKey,
} from "@/features/promotions/services/hero-banner";

interface BannerConfig {
  component: (user: IUser | null, banner: HeroBannerPublic) => ReactNode;
}

const renderDepositBonus = (user: IUser | null, banner: HeroBannerPublic) => (
  <DepositBonusCarouselItem user={user} banner={banner} />
);

const BANNER_CONFIG: Partial<Record<ComponentKey, BannerConfig>> = {
  [ComponentKey.TELEGRAM]: { component: renderDepositBonus },
  [ComponentKey.DEPOSIT_BONUS]: { component: renderDepositBonus },
  [ComponentKey.VERIFICATION_BONUS]: { component: renderDepositBonus },
  [ComponentKey.TRUSTPILOT]: { component: renderDepositBonus },
  [ComponentKey.SLOT_CASHBACK]: { component: renderDepositBonus },
};

export interface HeroClientProps {
  user: IUser | null;
  banners: HeroBannerPublic[];
}

export const HeroClient = ({ user, banners }: HeroClientProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [],
  );
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  const loading = banners.length === 0;

  return (
    <section className="relative w-full mt-3 mb-[18px] md:mt-[18px]">
      <div className="relative w-full px-4 md:px-[12px] lg:px-[18px]">
        <div className="relative w-full max-w-content mx-auto">
          <div className="relative flex flex-col w-full pb-4">
            {loading ? (
              <Skeleton className="!bg-[#FFFFFF14] after:!bg-transparent rounded-[22px] w-full h-[260px] md:h-[300px]" />
            ) : (
              <div
                className="overflow-x-clip overflow-y-visible -ml-4 h-[260px] md:h-[300px]"
                ref={mounted ? emblaRef : undefined}
              >
                <div className="flex">
                  {banners.map((banner) => {
                    const content =
                      banner.bannerType === BannerType.COMPONENT &&
                      banner.componentKey ? (
                        BANNER_CONFIG[banner.componentKey]?.component(
                          user,
                          banner,
                        )
                      ) : (
                        <ImageBanner banner={banner} />
                      );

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
            <div className="flex mt-[16px] justify-center items-center h-[10px]">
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
