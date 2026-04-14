'use client';
import SecurityGuardIcon from "@/components/ui/icons/SecurityGuardIcon";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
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