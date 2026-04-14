import { FC } from "react";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { Link } from "@/i18n/navigation";
import useSideMenuStore from "@/shared/stores/side-menu.store";
import clsx from "clsx";

interface Props {
  expandedImageSrc: string;
  imageSrc: string;
  label: string;
  href?: string;
  onClick?: () => void;
}

const PerkItem: FC<Props> = (props) => {
  const { isOpen } = useSideMenuStore();

  const onClick = () => {
    props.onClick?.();
  };

  const content = (
    <div
      className={clsx("relative cursor-pointer", {
        'w-[114px]': isOpen,
        'w-[40px]': !isOpen,
      })}
    >
      <Image
        src={isOpen ? props.expandedImageSrc : props.imageSrc}
        width={isOpen ? 228 : 104}
        height={isOpen ? 104 : 52}
        alt={props.label}
      />
        {isOpen && (
        <div className="absolute bottom-1.5 flex items-end justify-center h-full w-full">
          <Typography
            type={TypographyTypeEnum.CaptionTwoExtraBold}
            htmlTag={TypographyHtmlTagEnum.Span}
          >
            {props.label}
          </Typography>
        </div>
      )}
    </div>
  );

  if (props.href) {
    return <Link href={props.href} onClick={onClick}>{content}</Link>;
  }

  return <div onClick={onClick}>{content}</div>;
};

export default PerkItem;
