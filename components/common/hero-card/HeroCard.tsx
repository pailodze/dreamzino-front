import { FC, ReactNode, CSSProperties } from "react";
import Image from "next/image";

interface ImageConfig {
  src: string;
  width: number;
  height: number;
  position?: CSSProperties;
  tabletPosition?: CSSProperties;
  vw?: number;
}

interface DescriptionConfig {
  mobile: string;
  desktop: string;
}

interface DescriptionMaxWidth {
  mobile?: number;
  desktop?: number;
}

interface Props {
  // Legacy props (for backward compatibility)
  title?: string;
  caption?: string;
  description?: string | DescriptionConfig;
  descriptionMaxWidth?: DescriptionMaxWidth;
  desktopImage?: ImageConfig;
  mobileImage?: ImageConfig;
  // New flexible props
  children?: ReactNode;
  rightContentMobile?: ReactNode;
  rightContentDesktop?: ReactNode;
  // Common props
  priority?: boolean;
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
  flipped?: boolean;
  preserveImagePosition?: boolean;
  mobileOverflowVisible?: boolean;
  align?: "left" | "center";
}

const HeroCard: FC<Props> = ({
  title,
  caption,
  description,
  descriptionMaxWidth,
  desktopImage,
  mobileImage,
  children,
  rightContentMobile,
  rightContentDesktop,
  priority = false,
  footer,
  className,
  style,
  flipped = false,
  preserveImagePosition = false,
  mobileOverflowVisible = false,
  align = "left",
}) => {
  const isCentered = align === "center" && !flipped;
  const isLegacyMode = !children && (title || caption || description);

  const isStringDescription = typeof description === "string";
  const mobileDesc = isStringDescription ? description : description?.mobile;
  const desktopDesc = isStringDescription ? description : description?.desktop;

  const mobileImg = mobileImage || desktopImage;
  const desktopImg = desktopImage || mobileImage;

  return (
    <div className={`relative ${mobileOverflowVisible ? 'overflow-visible' : 'overflow-hidden'} md:overflow-visible flex flex-col justify-between h-[176px] md:h-[323px] p-4 md:p-8 rounded-[16px] bg-[#1A1726CC] backdrop-blur-[8px] ${className ?? ''}`} style={style}>
      {/* Legacy image rendering */}
      {isLegacyMode && (
        <>
          {/* Mobile image - 375px to 767px (centered, no oversizing) */}
          {mobileImg && (
            <Image
              src={mobileImg.src}
              width={mobileImg.width}
              height={mobileImg.height}
              alt=""
              priority={priority}
              fetchPriority={priority ? "high" : undefined}
              className="absolute pointer-events-none block md:hidden object-contain"
              style={{
                ...mobileImg.position,
                width: `min(${mobileImg.width}px, ${mobileImg.vw ?? 65}vw)`,
                height: 'auto',
              }}
            />
          )}
          {/* Tablet image - 768px to 1024px (right-aligned, balanced at 768px) */}
          {desktopImg && (
            <Image
              src={desktopImg.src}
              width={desktopImg.width}
              height={desktopImg.height}
              alt=""
              priority={priority}
              fetchPriority={priority ? "high" : undefined}
              className="absolute pointer-events-none hidden md:block lg:hidden object-contain"
              style={{
                ...(desktopImg.tabletPosition ?? desktopImg.position),
                width: `clamp(${desktopImg.width * 0.45}px, ${(desktopImg.vw ?? 40) + 2}vw, ${desktopImg.width}px)`,
                height: 'auto',
                ...(preserveImagePosition ? {} : { bottom: 0, right: -20 }),
              }}
            />
          )}
          {/* Desktop image - 1025px to 1536px (right-aligned, full coverage) */}
          {desktopImg && (
            <Image
              src={desktopImg.src}
              width={desktopImg.width}
              height={desktopImg.height}
              alt=""
              priority={priority}
              fetchPriority={priority ? "high" : undefined}
              className="absolute pointer-events-none hidden lg:block 2xl:hidden object-contain"
              style={{
                ...desktopImg.position,
                width: `clamp(${desktopImg.width * 0.55}px, ${desktopImg.vw ?? 40}vw, ${Math.min((desktopImg.vw ?? 40) / 100 * 1440, desktopImg.width)}px)`,
                height: 'auto',
                ...(preserveImagePosition ? {} : { bottom: 0, right: 0 }),
              }}
            />
          )}
          {/* Desktop image - 1537px to 4K (capped at 1440px size) */}
          {desktopImg && (
            <Image
              src={desktopImg.src}
              width={desktopImg.width}
              height={desktopImg.height}
              alt=""
              priority={priority}
              fetchPriority={priority ? "high" : undefined}
              className="absolute pointer-events-none hidden 2xl:block object-contain"
              style={{
                ...desktopImg.position,
                width: `${Math.min((desktopImg.vw ?? 40) / 100 * 1440, desktopImg.width)}px`,
                height: 'auto',
                ...(preserveImagePosition ? {} : { bottom: 0, right: 0 }),
              }}
            />
          )}
        </>
      )}

      {isLegacyMode ? (
        <>
          <div className={`flex ${flipped ? 'flex-row-reverse' : ''} ${isCentered ? 'justify-center' : ''}`}>
            {flipped && <div className="hidden md:flex md:flex-1" />}
            <div className={`flex-1 flex flex-col relative z-10 ${flipped ? 'items-end' : ''} ${isCentered ? 'items-center' : ''}`}>
              <span className={`font-gilroy font-semibold text-[14px] leading-[20px] lg:font-bold lg:text-[24px] lg:leading-[28px] text-white ${flipped ? 'text-right' : ''} ${isCentered ? 'text-center' : ''}`}>
                {title}
              </span>
              <h2 className={`font-gilroy font-black text-[20px] leading-[24px] lg:text-[36px] lg:leading-[40px] text-primary ${flipped ? 'text-right' : ''} ${isCentered ? 'text-center' : ''}`}>
                {caption}
              </h2>
              {mobileDesc && (
                <p
                  className={`font-gilroy font-medium text-[12px] leading-[14px] text-white mt-1 block md:hidden ${flipped ? 'text-right' : ''} ${isCentered ? 'text-center' : ''}`}
                  style={{ maxWidth: descriptionMaxWidth?.mobile ?? 176 }}
                >
                  {mobileDesc}
                </p>
              )}
              {desktopDesc && (
                <p
                  className={`font-gilroy font-medium text-[16px] leading-[20px] text-white mt-1 hidden md:block ${flipped ? 'text-right' : ''} ${isCentered ? 'text-center' : ''}`}
                  style={{ maxWidth: descriptionMaxWidth?.desktop ?? 592 }}
                >
                  {desktopDesc}
                </p>
              )}
            </div>
            {!flipped && !isCentered && <div className="hidden md:flex md:flex-1" />}
          </div>
          {footer && (
            <div className={`mt-auto relative z-10 ${flipped ? 'flex justify-end' : ''} ${isCentered ? 'flex justify-center' : ''}`}>
              {footer}
            </div>
          )}
        </>
      ) : (
        <div className="flex md:gap-10 justify-between h-full">
          <div className="flex-1 flex flex-col relative z-10 flex-shrink-0">
            {children}
          </div>
          {rightContentMobile && (
            <div className="relative z-10 w-fit h-fit block lg:hidden">
              {rightContentMobile}
            </div>
          )}
          {rightContentDesktop && (
            <div className="relative z-10 hidden lg:block flex-shrink-0">
              {rightContentDesktop}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HeroCard;