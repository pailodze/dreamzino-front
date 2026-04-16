import Link from "next/link";
import { type HeroBannerPublic } from "@/features/promotions/services/hero-banner";

interface Props {
  banner: HeroBannerPublic;
}

function isExternal(link: string) {
  return link.startsWith("http://") || link.startsWith("https://");
}

export default function ImageBanner({ banner }: Props) {
  if (!banner.imageContent) return null;

  const { imageDesktop, imageTablet, imageMobile } = banner.imageContent;
  const desktop = imageDesktop || imageTablet || imageMobile;
  if (!desktop) return null;

  const mobile = imageMobile || imageTablet || desktop;
  const tablet = imageTablet || imageMobile || desktop;

  const content = (
    <picture>
      {mobile !== desktop && (
        <source media="(max-width: 767px)" srcSet={mobile} />
      )}
      {tablet !== desktop && (
        <source media="(max-width: 1023px)" srcSet={tablet} />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={desktop}
        alt="Banner"
        className="w-full h-full rounded-[22px] object-cover"
      />
    </picture>
  );

  if (!banner.link) {
    return <div className="block w-full h-full">{content}</div>;
  }

  if (isExternal(banner.link)) {
    return (
      <a
        href={banner.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full h-full"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={banner.link} className="block w-full h-full">
      {content}
    </Link>
  );
}
