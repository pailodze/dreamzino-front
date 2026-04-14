import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import { FC, PropsWithChildren } from "react";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size.enum";

interface Props extends PropsWithChildren {
  isLoading: boolean;
  isValid: boolean;
  onClick?: () => void;
  htmlType?: "button" | "reset" | "submit"
}

const AuthButton: FC<Props> = (props) => {
  const htmlType = props.htmlType ?? 'submit';

  return (
    <Button
      type={htmlType}
      variant={ButtonVariantEnum.Primary}
      isLoading={props.isLoading}
      className="w-full !font-gilroy"
      onClick={props.onClick}
      size={ButtonSizeEnum.Lg}
      isDisabled={!props.isValid}
    >
      {props.children}
    </Button>
  );
};

export default AuthButton;
