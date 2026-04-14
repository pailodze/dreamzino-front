import Image from "next/image";
import React, { FC } from "react";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import {getTranslations} from "next-intl/server";
import clsx from "clsx";

interface Props {
  background: string;
  image: string;
  rankTitle: string;
  descriptions: string[];
  icons: React.ReactNode[];
  locked: string[];
}

const RankCard: FC<Props> = async (props) => {
  const t = await getTranslations();

  return (
    <div
      className="py-8 w-[288px] px-4 rounded-2xl bg-no-repeat bg-center bg-cover flex-shrink-0"
      style={{ backgroundImage: `url(${props.background})` }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex justify-center">
          <Image
            src={props.image}
            alt={props.rankTitle}
            height={148}
            width={148}
          />
        </div>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-2">
            <Heading tag={'h5'} type={HeadingTypeEnum.HeadlineTwoBlack}>
              {props.rankTitle}
            </Heading>
          </div>
          <div className="flex flex-col gap-4">
            {props.descriptions.map((line, index) => (
              <div
                key={index}
                className="flex justify-between items-center gap-2"
              >
                <Typography
                  color="text-text-secondary"
                  type={TypographyTypeEnum.BodyThreeMedium}
                  htmlTag={TypographyHtmlTagEnum.Paragraph}
                  className={clsx("", {
                    "line-through opacity-70": props.locked.includes(line),
                  })}
                >
                  {t(line)}
                </Typography>
                <div
                  className={
                    "flex rounded-full border border-stroke-light bg-surface-contrast-light-20 w-8 h-8 items-center justify-center"
                  }
                >
                  {props.icons[index] && props.icons[index]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankCard;
