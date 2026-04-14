import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { InputSizeEnum } from "@/shared/components/Input/types/enums/input-size.enum";
import Input, { InputProps } from "@/shared/components/Input/Input";
import { FieldValues } from "react-hook-form";
import { useTranslations } from "next-intl";

export interface AuthInputProps<T extends FieldValues>
  extends Omit<
    InputProps<T>,
    "labelPlacement" | "className" | "label" | "placeholder"
  > {
  label?: string;
  placeholder: string;
}

const AuthInput = <T extends FieldValues>(props: AuthInputProps<T>) => {
    const t = useTranslations();

    return (
        <div className="w-full flex flex-col gap-1">
            {props.label && (
                <label htmlFor={props.name}>
                    <Typography
                        type={TypographyTypeEnum.CaptionThreeMedium}
                        htmlTag={TypographyHtmlTagEnum.Div}
                        className={"!text-text-contrast"}
                    >
                        {t(props.label)}
                    </Typography>
                </label>
            )}
            <Input
                id={props.name}
                size={InputSizeEnum.Large}
                type={props.type}
                name={props.name}
                variant={"bordered"}
                labelPlacement={"outside"}
                placeholder={props.placeholder}
                button={props.button}
                control={props.control}
                classNames={props.classNames}
                className={'bg-surface-contrast-light-30  data-[hover=true]:bg-surface-contrast-light-30 data-[focus=true]:!bg-surface-contrast-light-30'}
            />
        </div>
    )
};

export default AuthInput;
