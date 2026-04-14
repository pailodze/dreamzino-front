'use client';
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import { FC } from "react";
import SecretKeyInput from "@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/SecretKeySection/components/SecretKeyInput/SecretKeyInput";
import { useTranslations } from "next-intl";

interface Props {
  twoFactorAuthenticationSecretKey: string;
}

const SecretKeySection: FC<Props> = (props) => {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-2">
      <Heading
          tag={'h5'}
        type={HeadingTypeEnum.HeadlineSixMedium}
        className="text-text-contrast"
      >
        {t('security.orEnterSecretKeyManually')}
      </Heading>
      <SecretKeyInput
        twoFactorAuthenticationSecretKey={props.twoFactorAuthenticationSecretKey}
      />
    </div>
  );
};

export default SecretKeySection;
