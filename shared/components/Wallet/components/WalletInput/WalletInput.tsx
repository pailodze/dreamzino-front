import { InputSizeEnum } from "@/shared/components/Input/types/enums/input-size.enum";
import Button from "@/shared/components/Button/Button";
import { ButtonSizeEnum } from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";
import Input from "@/shared/components/Input/Input";
import { ReactNode } from "react";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { Control, FieldValues, Path } from "react-hook-form";

interface Props<T extends FieldValues> {
  value?: string;
  button?: {
    onClick?: () => void;
    content: string | ReactNode;
  };
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  label?: string;
  name?: string;
  control?: Control<T>;
  startContent?: ReactNode;
  type?: string
}

const WalletInput = <T extends FieldValues>(props: Props<T>) => {
  const isDisabled = props.isDisabled ?? true;

  const inputContent = (
    <Input
      type={props.type}
      image={props.startContent}
      isDisabled={isDisabled}
      value={props.value}
      id={props.name}
      control={props.control}
      onValueChange={props.onChange}
      name={props.name as Path<T>}
      classNames={{
        base: "data-[disabled=true]:opacity-100 pointer-events-auto",
        innerWrapper: "justify-between",
      }}
      size={InputSizeEnum.Large}
      button={
        props.button && props.button.content ? (
          <Button
            size={ButtonSizeEnum.Md}
            onClick={() => props.button?.onClick?.()}
            variant={ButtonVariantEnum.Secondary}
          >
            {props.button.content}
          </Button>
        ) : null
      }
    />
  );

  return props.label ? (
    <div className="flex flex-col gap-2">
      <label>
        <Typography
          className="!text-[#6F7B89]"
          type={TypographyTypeEnum.BodyThreeMedium}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {props.label}
        </Typography>
      </label>
      {inputContent}
    </div>
  ) : (
    inputContent
  );
};

export default WalletInput;
