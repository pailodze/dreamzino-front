import { InputSizeEnum } from "@/types/enums/input-size";
import CopySecretKeyButton from "@/features/dialogs/components/two-factor-authentication-dialog/CopySecretKeyButton";
import TextInput from "@/components/ui/inputs/TextInput";
import {FC} from "react";

interface Props {
    twoFactorAuthenticationSecretKey: string;
}

const SecretKeyInput: FC<Props> = (props) => (
  <TextInput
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
