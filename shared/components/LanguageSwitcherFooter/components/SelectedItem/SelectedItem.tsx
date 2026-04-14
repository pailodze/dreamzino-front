import { FC } from "react";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";

interface Props {
  id: string;
  label: string;
}

const SelectedItem: FC<Props> = (props) => {
    return (
    <div key={props.id} className="flex items-center gap-2">
      <Image
        src={`/icons/flags/${props.id}.png`}
        width={24}
        height={24}
        alt={"Flag"}
      />
      <Typography type={TypographyTypeEnum.BodyThreeMedium} htmlTag={TypographyHtmlTagEnum.Span}>{props.label}</Typography>
    </div>
  );
};

export default SelectedItem;
