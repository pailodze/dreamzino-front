import {
  type HeroBannerPublic,
  BannerType,
  ComponentKey,
} from "@/features/promotions/services/hero-banner";

export interface HeroBackground {
  desktop: string;
  mobile: string;
}

export const DEFAULT_BACKGROUND: HeroBackground = {
  desktop: "/images/banner-background.png",
  mobile: "/images/banner-background-mobile.png",
};

export const JOURNEY_BACKGROUND: HeroBackground = { desktop: "", mobile: "" };

const BACKGROUND_MAP: Record<ComponentKey, HeroBackground> = {
  [ComponentKey.STARTER_PACK]: {
    desktop: "/images/banner-background.png",
    mobile: "/images/banner-background-mobile.png",
  },
  [ComponentKey.STARTER_PACK_FLIPPED]: {
    desktop: "/images/banner-background.png",
    mobile: "/images/banner-background-mobile.png",
  },
  [ComponentKey.WHEEL]: {
    desktop: "/images/banner-background-2.png",
    mobile: "/images/banner-background-2-mobile.png",
  },
  [ComponentKey.SLOTS]: {
    desktop: "/images/banner-background-3.png",
    mobile: "/images/banner-background-3-mobile.png",
  },
  [ComponentKey.CASHBACK]: {
    desktop: "/images/hero/cashback-bg.png",
    mobile: "/images/hero/depositbonus-bg-mobile.png",
  },
  [ComponentKey.SEAMLESS_KYC]: {
    desktop: "/images/hero/seamleeswithdrawal-bg-desktop.png",
    mobile: "/images/hero/seamlesskyc-bg-mobile.png",
  },
  [ComponentKey.CRASH_GAMES]: {
    desktop: "/images/hero/findyour-bg-desktop.png",
    mobile: "/images/hero/findyour-bg-mobile.png",
  },
  [ComponentKey.TELEGRAM]: {
    desktop: "/images/hero/telegram-bg.png",
    mobile: "/images/hero/telegram-bg-mobile.png",
  },
  [ComponentKey.DEPOSIT_BONUS]: {
    desktop: "/images/hero/depositbonus-bg.png",
    mobile: "/images/hero/depositbonus-bg-mobile.png",
  },
  [ComponentKey.VERIFICATION_BONUS]: DEFAULT_BACKGROUND,
  [ComponentKey.TRUSTPILOT]: DEFAULT_BACKGROUND,
  [ComponentKey.SLOT_CASHBACK]: DEFAULT_BACKGROUND,
  [ComponentKey.WAGER]: DEFAULT_BACKGROUND,
};

export function getBackgroundForBanner(banner: HeroBannerPublic): HeroBackground {
  if (banner.bannerType === BannerType.IMAGE || !banner.componentKey)
    return DEFAULT_BACKGROUND;
  return BACKGROUND_MAP[banner.componentKey] ?? DEFAULT_BACKGROUND;
}

export function computeBackgrounds(banners: HeroBannerPublic[], hasJourney: boolean): HeroBackground[] {
  return [
    ...(hasJourney ? [JOURNEY_BACKGROUND] : []),
    ...banners.map(getBackgroundForBanner),
  ];
}
