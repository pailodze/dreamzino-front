'use client';
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import StoreDownloadCards from "@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/StoreDownloadCards/StoreDownloadCards";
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
