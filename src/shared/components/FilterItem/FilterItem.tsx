"use client";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { FC, ReactNode } from "react";
import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";

type FilterItemProps = {
  title: string;
  icon: string | ReactNode;
  href: string;
  className?: string;
  shouldBeActiveOnNone?: boolean;
};

const FilterItem: FC<FilterItemProps> = (props) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg h-[34px]";
  const activeStyle = "bg-primary/[0.08] border border-primary";
  const inactiveStyle =
    "bg-white/[0.08] hover:bg-white/[0.12]";
  const { category } = useParams();
  const isActive = props.shouldBeActiveOnNone
    ? !category
    : category?.toString()
      ? props.href.endsWith(category?.toString())
      : false;

  const className = clsx(
    baseStyle,
    {
      [activeStyle]: isActive,
      [inactiveStyle]: !isActive,
    },
    props.className,
  );

  return (
    <Link href={`/${props.href}`} className="flex-shrink-0">
      <button className={className}>
        {typeof props.icon === "string" ? (
          <div
            className={clsx("[&_svg]:w-[20px] [&_svg]:h-[20px]", {
              "[&_svg]:!fill-white/60 [&_path]:!fill-white/60":
                !isActive,
              "[&_svg]:!fill-primary [&_path]:!fill-primary":
                isActive,
            })}
            dangerouslySetInnerHTML={{ __html: props.icon }}
          ></div>
        ) : (
          props.icon
        )}
        <Typography
          htmlTag={TypographyHtmlTagEnum.Span}
          type={TypographyTypeEnum.LabelThreeSemiBold}
          className={isActive ? "text-primary" : "text-white/60"}
        >
          {props.title}
        </Typography>
      </button>
    </Link>
  );
};

export default FilterItem;
