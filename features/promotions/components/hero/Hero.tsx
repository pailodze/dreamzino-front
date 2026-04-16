import { getHeroBanners } from "@/features/promotions/services/hero-banner";
import { HeroClient } from "./HeroClient";
import { IUser } from "@/types/user";

interface Props {
  user: IUser | null;
  categorySlug?: string;
}

export const Hero = async ({ user, categorySlug }: Props) => {
  const banners = await getHeroBanners(categorySlug);

  return <HeroClient user={user} banners={banners} />;
};

export default Hero;
