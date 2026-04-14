import { FC } from "react";
import Typography from "@/components/ui/typography/Typography";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";

interface Props {
  title: string;
  value: string;
}

const BuyCryptoInfoItem: FC<Props> = (props) => {
  return (
    <div className="flex items-center justify-between">
      <Typography
        htmlTag={TypographyHtmlTagEnum.Span}
        type={TypographyTypeEnum.BodyThreeMedium}
        className="!text-text-secondary"
      >
        {props.title}
      </Typography>
      <Typography
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
      >
        {props.value}
      </Typography>
    </div>
  );
};

export default BuyCryptoInfoItem;
