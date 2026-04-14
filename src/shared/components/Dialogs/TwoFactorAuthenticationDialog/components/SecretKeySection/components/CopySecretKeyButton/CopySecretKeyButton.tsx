"use client";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import Button from "@/shared/components/Button/Button";
import { copyString } from "@/shared/helpers/copy-string";
import { FC } from "react";

interface Props {
  twoFactorAuthenticationSecretKey: string;
}

const CopySecretKeyButton: FC<Props> = (props) => {
  return (
    <Button
      onClick={() => copyString(props.twoFactorAuthenticationSecretKey)}
      variant={ButtonVariantEnum.Secondary}
      size={ButtonSizeEnum.Sm}
    >
      Copy
    </Button>
  );
};

export default CopySecretKeyButton;
