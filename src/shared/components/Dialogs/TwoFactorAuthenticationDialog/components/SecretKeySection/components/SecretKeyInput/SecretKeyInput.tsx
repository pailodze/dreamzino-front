import { InputSizeEnum } from "@/shared/components/Input/types/enums/input-size.enum";
import CopySecretKeyButton from "@/shared/components/Dialogs/TwoFactorAuthenticationDialog/components/SecretKeySection/components/CopySecretKeyButton/CopySecretKeyButton";
import Input from "@/shared/components/Input/Input";
import {FC} from "react";

interface Props {
    twoFactorAuthenticationSecretKey: string;
}

const SecretKeyInput: FC<Props> = (props) => (
  <Input
    isDisabled
    size={InputSizeEnum.Large}
    classNames={{
      inputWrapper: "!p-2",
      input: "truncate w-[150px] md:w-[280px] block",
      innerWrapper: "justify-between",
      base: "opacity-100 pointer-events-auto",
    }}
    button={
      <CopySecretKeyButton
        twoFactorAuthenticationSecretKey={
          props.twoFactorAuthenticationSecretKey
        }
      />
    }
    value={props.twoFactorAuthenticationSecretKey}
  />
);

export default SecretKeyInput;
