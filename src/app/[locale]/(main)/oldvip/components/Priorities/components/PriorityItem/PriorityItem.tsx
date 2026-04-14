"use client";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import clsx from "clsx";

interface Props {
  title: string;
  description: string;
  progress: number;
  isActive: boolean;
  onClick: () => void;
}

const PriorityItem: FC<Props> = (props) => {
  return (
    <div className="flex flex-col gap-4 cursor-pointer" onClick={props.onClick}>
      <div className="flex flex-col gap-3">
        <Heading
            tag={'h3'}
          className={clsx('transition-colors duration-200 ease-in-out', {
            "text-text-secondary ": !props.isActive,
          })}
          type={HeadingTypeEnum.HeadlineOneBold}
        >
          {props.title}
        </Heading>
        <Typography
          className="text-text-secondary h-[36px] line-clamp-2"
          type={TypographyTypeEnum.BodyThreeMedium}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {props.description}
        </Typography>
      </div>
      <div className="w-full h-[2px] bg-surface-contrast-light-20">
        <div
          style={{ width: `${props.progress}%` }}
          className={clsx(
            "h-full transition-all duration-[50ms] bg-stroke-active",
            {
              hidden: !props.isActive,
            },
          )}
        ></div>
      </div>
    </div>
  );
};

export default PriorityItem;
