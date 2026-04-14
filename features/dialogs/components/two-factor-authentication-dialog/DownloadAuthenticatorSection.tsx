'use client';
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag";
import StoreDownloadCards from "@/features/dialogs/components/two-factor-authentication-dialog/StoreDownloadCards";
import { useTranslations } from "next-intl";

const DownloadAuthenticatorSection = () => {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Typography
          type={TypographyTypeEnum.BodyThreeMedium}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {t('security.scanQrCodeWithAuthenticator')}
        </Typography>
        <StoreDownloadCards />
      </div>
    </div>
  );
};

export default DownloadAuthenticatorSection;
