import { FC, ReactNode } from "react";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import { HEADING_TYPE_CONFIG } from "@/shared/components/Heading/constants/heading-type-classname.constants";
import { HeadingType } from "@/shared/components/Heading/types/heading-type";

interface Props {
  children: ReactNode;
  type: HeadingTypeEnum;
  className?: string;
  tag: HeadingType;
}

const Heading: FC<Props> = (props) => {
  const Type = props.tag;
  const className = `font-montserrat ${HEADING_TYPE_CONFIG[props.type].classNames} ${props.className}`;
  return <Type className={className}>{props.children}</Type>;
};

export default Heading;
