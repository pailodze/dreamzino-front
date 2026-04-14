import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Input from "@/shared/components/Input/Input";
import { InputSizeEnum } from "@/shared/components/Input/types/enums/input-size.enum";
import { FC, JSX } from "react";
import Image from "next/image";

interface Props {
  title: string;
  icon?: JSX.Element;
  value: string;
  imageSrc?: string;
  isUsd: boolean;
  onChange: (isUsd: boolean, value: string) => void;
}

const WalletUsdToCryptoConverterInput: FC<Props> = (props) => {
  return (
    <div className="flex flex-col gap-2 flex-1 flex-shrink-0">
      <Typography
        color={"text-text-secondary"}
        type={TypographyTypeEnum.BodyFourMedium}
        htmlTag={TypographyHtmlTagEnum.Paragraph}
      >
        {props.title}
      </Typography>
      <Input
        type="number"
        onValueChange={(value) => props.onChange?.(props.isUsd, value)}
        value={props.value}
        classNames={{
          inputWrapper: "w-full !px-3  !py-[13px]",
          input:
            "appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none w-[90px] truncate",
        }}
        image={
          props.imageSrc ? (
            <Image
              src={props.imageSrc}
              alt={"Crypto Icon"}
              width={20}
              height={20}
            />
          ) : (
            props.icon
          )
        }
        size={InputSizeEnum.Large}
      />
    </div>
  );
};

export default WalletUsdToCryptoConverterInput;
