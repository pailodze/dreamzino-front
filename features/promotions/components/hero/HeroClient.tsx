"use client";
import { useState, useEffect } from "react";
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

const SLIDE_HEIGHT_CLASS = "h-[260px] md:h-[300px]";

export interface HeroClientProps {
  user: IUser | null;
  banners: HeroBannerPublic[];
}

function renderSlide(banner: HeroBannerPublic, user: IUser | null) {
  if (banner.bannerType === BannerType.IMAGE) {
    return <ImageBanner banner={banner} />;
  }
  if (banner.componentKey === ComponentKey.DEPOSIT_BONUS) {
    return <DepositBonusCarouselItem user={user} />;
  }
  return null;
}

export const HeroClient = ({ user, banners }: HeroClientProps) => {
  const [mounted, setMounted] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [],
  );
  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi);

  useEffect(() => {
    setMounted(true);
  }, []);

  const loading = banners.length === 0;

  return (
    <section className="relative w-full mt-3 mb-[18px] md:mt-[18px]">
      <div className="w-full px-4 md:px-[12px] lg:px-[18px]">
        <div className="w-full max-w-content mx-auto flex flex-col pb-4">
          {loading ? (
            <Skeleton
              className={`!bg-[#FFFFFF14] after:!bg-transparent rounded-[22px] w-full ${SLIDE_HEIGHT_CLASS}`}
            />
          ) : (
            <div
              className={`overflow-x-clip overflow-y-visible -ml-4 ${SLIDE_HEIGHT_CLASS}`}
              ref={mounted ? emblaRef : undefined}
            >
              <div className="flex">
                {banners.map((banner) => {
                  const content = renderSlide(banner, user);
                  if (!content) return null;
                  return (
                    <div
                      key={`${banner.bannerType}-${banner.componentKey || banner.position}`}
                      className="flex-[0_0_100%] flex-shrink-0 pl-4"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {loading ? (
            <div className="flex mt-[16px] justify-center items-center h-[10px] gap-1">
              <Skeleton className="w-4 h-2 rounded-full" />
              <Skeleton className="w-2 h-2 rounded-full" />
              <Skeleton className="w-2 h-2 rounded-full" />
            </div>
          ) : scrollSnaps.length > 1 ? (
            <div className="flex mt-[16px] justify-center items-center h-[10px]">
              {scrollSnaps.map((_, idx) => (
                <DotButton
                  key={idx}
                  selected={selectedIndex === idx}
                  onClick={() => onDotButtonClick(idx)}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default HeroClient;
