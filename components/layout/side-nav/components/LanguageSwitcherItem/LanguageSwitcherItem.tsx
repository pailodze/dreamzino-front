import { FC } from "react";
import Image from "next/image";
import Typography from "@/components/ui/typography/Typography";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { useTranslations } from "next-intl";
import useSideMenuStore from "@/store/side-menu";

interface Props {
  selectedLanguage: string;
}

const LanguageSwitcherItem: FC<Props> = (props) => {
  const { isOpen } = useSideMenuStore();
  const t = useTranslations("languageSwitcher");
  const imageSrc = `/icons/flags/${props.selectedLanguage}.png`;
  const imageSize = isOpen ? 20 : 24;
  const label = t(props.selectedLanguage);

  return (
    <div className="flex items-center justify-center gap-2">
      <Image
        src={imageSrc}
        width={imageSize}
        height={imageSize}
        alt={`${label} Language Flag`}
      />
      {isOpen && (
        <Typography
          type={TypographyTypeEnum.BodyThreeSemiBold}
          htmlTag={TypographyHtmlTagEnum.Span}
        >
          {label}
        </Typography>
      )}
    </div>
  );
};

export default LanguageSwitcherItem;
