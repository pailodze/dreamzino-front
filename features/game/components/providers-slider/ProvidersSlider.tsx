"use client";

import { IProvider } from "@/types/provider";
import { FC } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import ProviderCard from "@/features/game/components/provider-card/ProviderCard";
import ArrowIcon from "@/components/ui/icons/types/ArrowIcon";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import SliderNavButtons from "@/components/ui/slider-nav-buttons/SliderNavButtons";
import Typography from "@/components/ui/typography/Typography";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";


interface Props {
  providers: IProvider[];
}

const ProvidersSlider: FC<Props> = (props) => {
  const t = useTranslations();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: 1,
    align: 'start'
  });

  return (
    <div className={"w-full"}>
      <div className="w-full flex items-center justify-between mb-4">
        <div className="text-white flex  items-center">
          <Link
            href={"/slots/all"}
            className="cursor-pointer transition-colors flex items-center relative flex-col"
          >
            <div className="flex flex-col">
              <Heading tag={"h2"} className="relative z-10" type={HeadingTypeEnum.HeadlineTwoBold}>
                {t('navigation.providers')}
              </Heading>
              <div className="flex  items-center gap-1">
                <Typography
                  htmlTag={TypographyHtmlTagEnum.Paragraph}
                  type={TypographyTypeEnum.CaptionThreeMedium}
                  color={"text-text-primary"}
                  className="text-[12px] relative z-10"
                >
                  <span className="hidden md:inline-block text-white">{props.providers.length} {t('common.viewAll')}</span>
                  <span className="flex md:hidden text-white">{props.providers.length} {t("common.viewAll")}</span>
                </Typography>
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L6 6L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </Link>
        </div>
        {emblaApi && (
          <SliderNavButtons
            classNames={{
              button: "w-8 h-8",
              wrapper: "!gap-1",
            }}
            emblaApi={emblaApi}
          />
        )}
      </div>
      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-2">
            {props.providers.map((provider) => (
              <div
                className="flex-shrink-0  relative w-[184px] pl-2"
                key={provider.id}
              >
                <ProviderCard
                  id={provider.id}
                  name={provider.name}
                  imageUrl={provider.imageUrl}
                  gameCount={provider.gameCount}
                  slug={provider.slug}
                  onlinePlayers={5}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProvidersSlider;
