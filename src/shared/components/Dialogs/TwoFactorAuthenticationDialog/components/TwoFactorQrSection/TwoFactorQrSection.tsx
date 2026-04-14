'use client';
import QrCode from "@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/QrCode/QrCode";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import { useTranslations } from "next-intl";

interface Props {
  authenticatorUrl?: string;
}

const TwoFactorQrSection: FC<Props> = (props) => {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-center gap-8 md:gap-10">
      <QrCode authenticatorUrl={props.authenticatorUrl} />
      <Typography
        type={TypographyTypeEnum.BodySecondMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
      >
        {t('security.enterCodeFromAppBelow')}
      </Typography>
    </div>
  );
};

export default TwoFactorQrSection;
