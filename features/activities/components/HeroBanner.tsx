"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import HeroCard from "@/components/common/hero-card/HeroCard";

const HeroBanner: FC = () => {
  const t = useTranslations("activities.hero");

  return (
    <HeroCard
      title={t("title")}
      className="!h-[167px] md:!h-[170px] !rounded-[22px] !bg-gradient-to-r !from-[#1a1040] !via-[#2d1b69] !to-[#4666FF]"
      align="center"
      footer={
        <button
          type="button"
          className="w-fit rounded-full bg-primary px-16 py-2 font-alexandria text-[16px] font-bold leading-[1.5em] text-white md:text-[18px] md:font-semibold"
          style={{
            boxShadow:
              "0px 0px 27.4px rgba(70, 102, 255, 0.54), 0px 4px 4px rgba(0, 0, 0, 0.25), inset 0px 4px 6.3px rgba(232, 236, 255, 0.26)",
          }}
        >
          {t("play")}
        </button>
      }
    />
  );
};

export default HeroBanner;
