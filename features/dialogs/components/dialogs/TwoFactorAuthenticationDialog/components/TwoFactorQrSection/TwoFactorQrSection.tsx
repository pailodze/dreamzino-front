'use client';
import QrCode from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/QrCode/QrCode";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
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
