"use client";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size.enum";
import Button from "@/components/ui/button/Button";
import { copyString } from "@/lib/copy-string";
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
