"use client";

import { FC } from "react";
import { useTranslations } from "next-intl";
import HeroCard from "@/components/common/hero-card/HeroCard";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

const HeroBanner: FC = () => {
  const t = useTranslations("activities.hero");

  return (
    <HeroCard
      title={t("title")}
      className="!h-[167px] md:!h-[170px] !rounded-[22px] !bg-gradient-to-r !from-[#1a1040] !via-[#2d1b69] !to-[#4666FF]"
      align="center"
      footer={
        <Button
          variant={ButtonVariantEnum.Primary}
          size={ButtonSizeEnum.Large}
        >
          {t("play")}
        </Button>
      }
    />
  );
};

export default HeroBanner;
