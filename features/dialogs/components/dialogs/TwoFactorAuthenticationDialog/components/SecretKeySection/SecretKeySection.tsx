'use client';
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import { FC } from "react";
import SecretKeyInput from "@/features/dialogs/components/dialogs/TwoFactorAuthenticationDialog/components/SecretKeySection/components/SecretKeyInput/SecretKeyInput";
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
