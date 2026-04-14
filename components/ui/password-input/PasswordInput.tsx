import { useState } from "react";
import AuthInput, {
  AuthInputProps,
} from "@/features/auth/components/auth/components/AuthInput/AuthInput";
import { FieldValues } from "react-hook-form";
import TogglePasswordVisibilityButton from "@/features/auth/components/auth/components/TogglePassowrdVisiblityButton/TogglePasswordVisibilityButton";

export type InputType = "text" | "password";

const PasswordInput = <T extends FieldValues>(props: AuthInputProps<T>) => {
  const [inputType, setInputType] = useState<InputType>("password");

  const onClick = () => {
    setInputType((prevState) => {
      return prevState === "password" ? "text" : "password";
    });
  };

  return (
    <AuthInput
      id={props.id}
      type={inputType}
      classNames={{
        inputWrapper: "!py-[7px] pl-4 !pr-2",
      }}
      button={
        <TogglePasswordVisibilityButton
          onClick={onClick}
          inputType={inputType}
        />
      }
      {...props}
    />
  );
};

export default PasswordInput;
