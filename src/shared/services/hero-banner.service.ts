import { baseFetch } from "@/shared/api/base/base-fetch";

export enum BannerType {
  COMPONENT = "COMPONENT",
  IMAGE = "IMAGE",
}

export enum ComponentKey {
  STARTER_PACK = "starter-pack",
  WHEEL = "wheel",
  WAGER = "wager",
  CASHBACK = "cashback",
  SLOTS = "slots",
  SEAMLESS_KYC = "seamless-kyc",
  CRASH_GAMES = "crash-games",
  TELEGRAM = "telegram",
  VERIFICATION_BONUS = "verification-bonus",
  DEPOSIT_BONUS = "deposit-bonus",
  TRUSTPILOT = "trustpilot",
  STARTER_PACK_FLIPPED = "starter-pack-flipped",
  SLOT_CASHBACK = "slot-cashback",
}

export interface HeroBannerPublic {
  componentKey: ComponentKey | null;
  link: string | null;
  position: number;
  bannerType: BannerType;
  imageContent: {
    imageDesktop: string | null;
    imageTablet: string | null;
    imageMobile: string | null;
  } | null;
}

export async function getHeroBanners(categorySlug?: string): Promise<HeroBannerPublic[]> {
  const query = categorySlug ? `?categorySlug=${categorySlug}` : "";
  const res = await baseFetch<HeroBannerPublic[]>(`hero-banners${query}`);
  return res.data ?? [];
}
