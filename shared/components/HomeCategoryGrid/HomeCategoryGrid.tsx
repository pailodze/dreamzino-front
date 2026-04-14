import Image from "next/image";
import { FC, CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import clsx from "clsx";
import { RandomizerItem } from "@/shared/services/randomizer.service";
import { getTranslations } from "next-intl/server";

export interface HomeCategoryItem {
  id: string;
  titleKey: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  playing?: number;
  width?: number;
  height?: number;
  bottom?: number
  containerHeight?: number;
  top?: number;
  amountKey: string;
  backgroundSrc?: string;
  backgroundGradient?: string;
  backgroundColor?: string;
}

interface Props {
  items?: HomeCategoryItem[];
  showBottomRow?: boolean;
}

const DEFAULT_ITEMS: HomeCategoryItem[] = [
  {
    id: "slots",
    titleKey: "slots",
    href: "/slots/all",
    imageSrc: "/images/home-categories/slots.png",
    backgroundGradient: "linear-gradient(69.09deg, #1D1729 0%, #371448 51.76%)",
    imageAlt: "",
    playing: 366,
    height: 1,
    width: 290,
    bottom: 54,
    containerHeight: 198,
    amountKey: 'category-slots',
  },
  {
    id: "sports",
    titleKey: "sports",
    href: "/sports",
    imageSrc: "/images/home-categories/sports.png",
    backgroundGradient: "linear-gradient(135deg, #1D2133 0%, #2C3145 100%)",
    imageAlt: "",
    playing: 1,
    width: 267,
    height: 202,
    bottom: 60,
    containerHeight: 198,
    amountKey: 'sports',
  },
  {
    id: "crash-games",
    titleKey: "crashGames",
    href: "/crash-games/all",
    imageSrc: "/images/home-categories/crash-games.png",
    backgroundGradient: "linear-gradient(69.09deg, #1D1729 0%, #5F3225 51.76%)",
    imageAlt: "",
    playing: 367,
    width: 186,
    height: 101,
    containerHeight: 136,
    bottom: 52,
    top: 8,
    amountKey: 'mini-games',
  },
  {
    id: "live-casino",
    titleKey: "liveCasino",
    href: "/live-casino/all",
    imageSrc: "/images/home-categories/roullete.png",
    backgroundGradient: "linear-gradient(69.09deg, #1D1729 0%, #5F1A25 51.76%)",
    imageAlt: "",
    playing: 953,
    containerHeight: 136,
    width: 152,
    height: 124,
    bottom: 56,
    amountKey: 'category-live-casino',
  },
  {
    id: "casino",
    titleKey: "gameShows",
    href: "/game-shows/all",
    imageSrc: "/images/home-categories/mini-games.png",
    backgroundGradient: "linear-gradient(69.09deg, #1D1729 0%, #5A1157 51.76%)",
    imageAlt: "",
    playing: 843,
    width: 148,
    height: 99,
    bottom: 62,
    containerHeight: 136,
    amountKey: 'casino',
  },
];

const HomeCategoryGrid: FC<Props> = async ({ items = DEFAULT_ITEMS, showBottomRow = true }) => {
  const [casino, sports, ...rest] = items;
  const t = await getTranslations('games');
  const getAmount = (item?: HomeCategoryItem) => 0
  const getTitle = (item: HomeCategoryItem) => t(item.titleKey as any);

  const desktopItems = (showBottomRow ? items : [casino, sports]).filter(
    (item): item is HomeCategoryItem => Boolean(item)
  );

  return (
    <section className="w-full flex flex-col gap-2 font-gilory">
      <div className="flex flex-col gap-2 md:hidden">
        <div className="grid grid-cols-2 gap-2">
          {casino && (
            <CategoryCard key={casino.id} item={casino} title={getTitle(casino)} playingText={t('playing')} amount={getAmount(casino)} large />
          )}
          {sports && (
            <CategoryCard key={sports.id} item={sports} title={getTitle(sports)} playingText={t('playing')} amount={getAmount(sports)} large />
          )}
        </div>

        {showBottomRow && (
          <div className="grid grid-cols-3 gap-2">
            {rest.map((item) => (
              <CategoryCard key={item.id} item={item} title={getTitle(item)} playingText={t('playing')} amount={getAmount(item)} />
            ))}
          </div>
        )}
      </div>

      <div className="hidden md:grid md:grid-cols-5 md:gap-3 xl:gap-4">
        {desktopItems.map((item) => (
          <CategoryCard key={item.id} item={item} title={getTitle(item)} playingText={t('playing')} amount={getAmount(item)} forceHeight={152} />
        ))}
      </div>
    </section>
  );
};

interface CategoryCardProps {
  item: HomeCategoryItem;
  title: string;
  playingText: string;
  large?: boolean;
  amount?: number;
  forceHeight?: number;
}

const hoverGradients: Record<string, string> = {
  slots: "linear-gradient(69.09deg, #CD00F8 0%, #DB2EFF 98%)",
  "crash-games": "linear-gradient(69.09deg, #FF6F20 0%, #FF8F52 98%)",
  casino: "linear-gradient(69.09deg, #EF00C9 0%, #FF29DD 98%)",
  "live-casino": "linear-gradient(69.09deg, #FF2020 0%, #FF5252 98%)",
};

const CARD_DIMENSIONS = {
  large: { height: 140, mobileWidth: 155, mobileHeight: 116 },
  small: { height: 104, mobileWidth: 90, mobileHeight: 72 },
} as const;

const SMALL_TITLE_IDS = new Set(["slots", "sports"]);

const CARD_VARIANTS = {
  large: {
    justify: "justify-end",
    margin: "ml-auto md:ml-0",
    translate: "translate-x-6 md:translate-x-0",
    titleWrapper: "-bottom-2 text-[16px]",
    titleSize: "text-[22px]",
    imageOffset: "-mt-[48px] md:mt-0",
    raisedOffset: "-mt-[48px] md:mt-0",
  },
  small: {
    justify: "justify-center",
    margin: "",
    translate: "translate-x-0",
    titleWrapper: "bottom-2",
    titleSize: "text-[14px] md:text-[14px]",
    imageOffset: "-mt-[56px] md:mt-0",
    raisedOffset: "-mt-[64px] md:mt-0",
  },
} as const;

const RAISED_MOBILE_IMAGE_IDS = new Set(["crash-games", "live-casino", "casino"]);

const CategoryCard: FC<CategoryCardProps> = ({ item, title, playingText, large, amount, forceHeight }) => {
  const isSports = item.id === "sports";
  const displayAmount = isSports ? 0 : amount;
  const Wrapper = isSports ? "div" : Link;
  const wrapperProps = isSports ? undefined : { href: item.href };
  const floatTopRight = Boolean(forceHeight);
  const hoverGradient = hoverGradients[item.id];
  const variant = large ? "large" : "small";
  const cardConfig = CARD_DIMENSIONS[variant];
  const variantClasses = CARD_VARIANTS[variant];
  const { height: cardHeight, mobileWidth: baseMobileWidth, mobileHeight: baseMobileHeight } = cardConfig;
  const resolvedHeight = forceHeight ?? cardHeight;
  const mobileScale =
    !large && resolvedHeight && cardHeight
      ? Math.max(1, resolvedHeight / cardHeight)
      : 1;
  const mobileWidth = Math.round(baseMobileWidth * mobileScale);
  const mobileHeight = Math.round(baseMobileHeight * mobileScale);

  const shouldRaiseMobileImage = !large && RAISED_MOBILE_IMAGE_IDS.has(item.id);
  const imageOffsetClass = large
    ? variantClasses.imageOffset
    : shouldRaiseMobileImage
      ? variantClasses.raisedOffset
      : variantClasses.imageOffset;

  const imageSizeClass = clsx(
    large ? "w-[155px] h-[116px] min-w-[155px] min-h-[116px]" : "shrink-0",
    floatTopRight
      ? "md:!w-[164px] md:!h-[123px]"
      : "md:!w-[140px] md:!h-[105px]",
    large && !floatTopRight && "md:w-[140px] md:h-[105px]",
    !large &&
      (floatTopRight
        ? "md:min-w-[164px] md:min-h-[123px]"
        : "md:min-w-[140px] md:min-h-[105px]")
  );
  const imageWrapperStyle: CSSProperties | undefined = !large
    ? {
      width: mobileWidth,
      height: mobileHeight,
      minWidth: mobileWidth,
      minHeight: mobileHeight,
    }
    : undefined;
  const desktopImageWidth = floatTopRight ? 164 : 140;
  const mobileImageWidth = large ? baseMobileWidth : mobileWidth;
  const { justify, margin, translate, titleWrapper, titleSize } = variantClasses;
  const resolvedTitleSize =
    large && SMALL_TITLE_IDS.has(item.id)
      ? CARD_VARIANTS.small.titleSize
      : titleSize;

  return (
    <Wrapper
      {...wrapperProps as any}
      style={{
        height: resolvedHeight ? `${resolvedHeight}px` : "auto",
      }}
      className={clsx(
        "relative rounded-[12px] flex items-center px-4",
        large ? "pb-4 md:pb-0" : "pb-0",
        !isSports && "group",
        isSports && "cursor-default"
      )}
    >
      <BackgroundLayers
        item={item}
        hoverGradient={hoverGradient}
        isSports={isSports}
      />

      <div
        className={clsx(
          "relative w-full h-full flex items-center md:justify-start",
          justify
        )}
      >
        <ImageWrapper
          item={item}
          large={large}
          floatTopRight={floatTopRight}
          imageSizeClass={imageSizeClass}
          imageOffsetClass={imageOffsetClass}
          imageWrapperStyle={imageWrapperStyle}
          desktopImageWidth={desktopImageWidth}
          mobileImageWidth={mobileImageWidth}
          marginClass={margin}
          translateClass={translate}
          disableHover={isSports}
          isSports={isSports}
        />

        <CardContent
          item={item}
          title={title}
          playingText={playingText}
          large={large}
          floatTopRight={floatTopRight}
          displayAmount={displayAmount}
          isSports={isSports}
          titleWrapperClass={titleWrapper}
          titleSizeClass={resolvedTitleSize}
        />
      </div>
    </Wrapper>
  );
};

interface BackgroundLayersProps {
  item: HomeCategoryItem;
  hoverGradient?: string;
  isSports: boolean;
}

const BackgroundLayers: FC<BackgroundLayersProps> = ({ item, hoverGradient, isSports }) => (
  <>
    <div
      className={clsx(
        "absolute inset-0 rounded-[12px] overflow-hidden"
      )}
      style={{
        backgroundColor: item.backgroundColor,
        ...(item.backgroundGradient && { background: item.backgroundGradient }),
      }}
    />

    {hoverGradient && !isSports && (
      <div
        className="absolute inset-0 rounded-[12px] opacity-0 transition-opacity duration-300 pointer-events-none group-hover:opacity-100 hidden md:block"
        style={{ background: hoverGradient }}
      />
    )}

    <div
      className={clsx(
        "absolute inset-0 rounded-[12px]",
        isSports ? "" : "bg-gradient-to-br from-black/10 via-transparent to-black/30"
      )}
      style={
        isSports
          ? {
            background:
              `linear-gradient(90deg, rgba(15, 15, 36, 0.9) 8.99%, rgba(20, 20, 20, 0) 65.4%), rgba(255, 255, 255, 0.08)`,
          }
          : undefined
      }
    />
  </>
);

interface ImageWrapperProps {
  item: HomeCategoryItem;
  large?: boolean;
  floatTopRight?: boolean;
  imageSizeClass: string;
  imageOffsetClass: string;
  imageWrapperStyle?: CSSProperties;
  desktopImageWidth: number;
  mobileImageWidth: number;
  marginClass: string;
  translateClass: string;
  disableHover?: boolean;
  isSports?: boolean;
}

const ImageWrapper: FC<ImageWrapperProps> = ({
  item,
  large,
  floatTopRight,
  imageSizeClass,
  imageOffsetClass,
  imageWrapperStyle,
  desktopImageWidth,
  mobileImageWidth,
  marginClass,
  translateClass,
  disableHover,
  isSports,
}) => {
  const baseTransforms = floatTopRight
    ? ["md:absolute md:top-[12px] md:right-2", "md:translate-x-10 md:-translate-y-6 md:scale-100"]
    : ["md:relative md:right-auto", "md:translate-x-12 md:-translate-y-6 md:scale-100"];

  const hoverTransforms = disableHover
    ? []
    : floatTopRight
      ? ["md:group-hover:translate-x-14 md:group-hover:-translate-y-8", "md:group-hover:scale-[1.06]"]
      : ["md:group-hover:translate-x-16 md:group-hover:-translate-y-8", "md:group-hover:scale-[1.06]"];

  return (
    <div
      className={clsx(
        "relative z-[2]",
        marginClass,
        "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "origin-bottom-left",
        translateClass,
        imageSizeClass,
        imageOffsetClass,
        baseTransforms,
        hoverTransforms
      )}
      style={imageWrapperStyle}
    >
      <Image
        src={item.imageSrc}
        alt={item.imageAlt}
        fill
        sizes={`(min-width: 768px) ${desktopImageWidth}px, ${mobileImageWidth}px`}
        className={clsx("object-contain", isSports && "mix-blend-luminosity opacity-70")}
        style={isSports ? { filter: "grayscale(100%)" } : undefined}
      />
    </div>
  );
};

const CardContent: FC<{
  item: HomeCategoryItem;
  title: string;
  playingText: string;
  large?: boolean;
  floatTopRight?: boolean;
  displayAmount?: number;
  isSports: boolean;
  titleWrapperClass: string;
  titleSizeClass: string;
}> = ({ item, title, playingText, large, floatTopRight, displayAmount, isSports, titleWrapperClass, titleSizeClass }) => (
  <div
    className={clsx(
      "absolute flex flex-col z-[3] items-start w-full",
      titleWrapperClass,
      "md:translate-x-0",
      floatTopRight && "md:bottom-4"
    )}
  >
    <span
      className={clsx(
        "text-white font-semibold tracking-wide whitespace-nowrap text-left",
        titleSizeClass,
      )}
    >
      {title}
    </span>
  </div>
);

export default HomeCategoryGrid;
