"use client";
import { FC } from "react";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import { Button } from "@heroui/button";
import { Link } from "@/i18n/navigation";
import {useTranslations} from "next-intl";

interface Props {
  image: {
    src: StaticImport;
    alt: string;
  };
  endContent: {
    name: string;
    blurColor: string;
  };
  button: {
    content: string;
    href: string;
  };
  tag: {
    color: string;
    content: string;
  };
}

const GameCategoryItem: FC<Props> = (props) => {
  const t = useTranslations();

  return (
    <div className={"relative rounded-2xl overflow-hidden"}>
      <div
        className="absolute left-6 top-4 py-1 px-2 rounded-full"
        style={{
          backgroundColor: props.tag.color,
        }}
      >
        <Typography
          type={TypographyTypeEnum.LabelTwoSemiBold}
          htmlTag={TypographyHtmlTagEnum.Paragraph}
        >
          {t(props.tag.content)}
        </Typography>
      </div>
      <Image
        src={props.image.src}
        alt={props.image.alt}
        quality={100}
        width={800}
        height={400}
        unoptimized={true}
        className="w-full h-auto min-h-40 object-cover aspect-1/1"
      />
      <div
        className="absolute flex items-center justify-between gap-2 bottom-0 px-4 py-[10px] md:px-6 backdrop-blur-3xl md:py-3 w-full z-10"
        style={{
          backgroundColor: props.endContent.blurColor,
        }}
      >
        <Heading type={HeadingTypeEnum.HeadlineOneBold} tag={"h5"}>
          {t(props.endContent.name)}
        </Heading>
        <Button
          as={Link}
          href={props.button.href}
          className="min-w-0 min-h-0 py-1 md:py-2 px-4 rounded-xl bg-[#FFFFFF33] flex-shrink-0"
        >
          {t(props.button.content)}
        </Button>
      </div>
    </div>
  );
};

export default GameCategoryItem;
