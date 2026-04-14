"use client";
import { useRouter } from "next/navigation";
import { type HeroBannerPublic } from "@/features/promotions/services/hero-banner";

export default function ImageBanner({ banner }: { banner: HeroBannerPublic }) {
  const router = useRouter();
  if (!banner.imageContent) return null;
  const { imageDesktop, imageTablet, imageMobile } = banner.imageContent;
  const mobile = imageMobile || imageTablet || imageDesktop;
  const tablet = imageTablet || imageMobile || imageDesktop;
  const desktop = imageDesktop || imageTablet || imageMobile;

  if (!desktop) return null;

  const isExternal = banner.link?.startsWith("https://") || banner.link?.startsWith("http://");

  const handleClick = () => {
    if (!banner.link) return;
    if (isExternal) {
      window.open(banner.link, "_blank");
    } else {
      router.push(banner.link);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`block w-full h-[176px] md:h-[323px] ${banner.link ? "cursor-pointer" : ""}`}
      role={banner.link ? "link" : undefined}
    >
      <picture>
        {mobile && mobile !== desktop && (
          <source media="(max-width: 767px)" srcSet={mobile} />
        )}
        {tablet && tablet !== desktop && (
          <source media="(max-width: 1023px)" srcSet={tablet} />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={desktop}
          alt="Banner"
          className="w-full rounded-[16px] object-cover h-full"
        />
      </picture>
    </div>
  );
}
