import { FC } from "react";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { Button } from "@heroui/button";

interface Props {
  value: string;
  label: string;
  onSelect: (value: string) => void;
}

const LanguagePickerItem: FC<Props> = (props) => {
  const flagSrc = `/icons/flags/${props.value}.png`;

  return (
    <Button
      variant="light"
      onPress={() => props.onSelect(props.value)}
      className="w-full min-h-0 h-auto px-0 py-0 bg-transparent data-[hover=true]:bg-transparent"
    >
      <div className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-[#040014]">
        <Image
          src={flagSrc}
          width={24}
          height={24}
          alt={`${props.label} Flag`}
          className="w-[24px] h-[24px] rounded-[50%] object-cover"
        />
        <Typography
          type={TypographyTypeEnum.LabelTwoMedium}
          htmlTag={TypographyHtmlTagEnum.Span}
          className="text-white w-full text-left"
        >
          {props.label}
        </Typography>
      </div>
    </Button>
  );
};

export default LanguagePickerItem;