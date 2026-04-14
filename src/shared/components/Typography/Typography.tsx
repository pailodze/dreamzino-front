import { FC, ReactNode } from "react";
import clsx from "clsx";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT } from "@/shared/components/Typography/constants/typography-map";

const defaultTagMap: Record<number, TypographyHtmlTagEnum> = {
  [TypographyTypeEnum.H1]: TypographyHtmlTagEnum.h1,
  [TypographyTypeEnum.H2]: TypographyHtmlTagEnum.h2,
  [TypographyTypeEnum.H3]: TypographyHtmlTagEnum.h3,
  [TypographyTypeEnum.H4]: TypographyHtmlTagEnum.h4,
  [TypographyTypeEnum.H5]: TypographyHtmlTagEnum.h5,
  [TypographyTypeEnum.Body]: TypographyHtmlTagEnum.Paragraph,
  [TypographyTypeEnum.Sm]: TypographyHtmlTagEnum.Paragraph,
  [TypographyTypeEnum.Xs]: TypographyHtmlTagEnum.Span,
  [TypographyTypeEnum.Xxs]: TypographyHtmlTagEnum.Span,
};

interface Props {
  children: ReactNode;
  type: TypographyTypeEnum;
  htmlTag?: TypographyHtmlTagEnum;
  color?: string;
  className?: string;
  itemProp?: string;
}

const Typography: FC<Props> = (props) => {
  const Tag = props.htmlTag ?? defaultTagMap[props.type] ?? TypographyHtmlTagEnum.Span;
  return (
    <Tag
      itemProp={props.itemProp ?? ""}
      className={clsx(
        TYPOGRAPHY_TYPE_CLASSNAME_CONSTANT[props.type],
        props.color,
        props.className,
      )}
    >
      {props.children}
    </Tag>
  );
};

export default Typography;
