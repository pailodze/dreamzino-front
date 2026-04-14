'use client';
import SecurityGuardIcon from "@/shared/components/Icons/SecurityGuardIcon";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { useTranslations } from "next-intl";

const TwoFactorIntro = () => {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-center gap-2 md:gap-3 lg:gap-6">
      <div className="flex flex-col items-center gap-4 md:gap-8">
        <SecurityGuardIcon
          width={"96"}
          height={"96"}
          className={"w-[72px] h-[72px] md:w-20 md:h-20 lg:w-24 lg:h-24"}
        />
        <Heading tag={'h4'} type={HeadingTypeEnum.HeadlineTwoBold}>{t('security.enable2faTitle')}</Heading>
      </div>
      <Typography
        type={TypographyTypeEnum.BodySecondMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
        className="text-white text-center"
      >
        {t('security.enterCodeFromAuthApp')}
      </Typography>
    </div>
  );
};

export default TwoFactorIntro;