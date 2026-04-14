"use client";
import { Link, useRouter } from "@/i18n/navigation";
import ProfileArrowLeftIcon from "@/components/ui/icons/ProfileArrowLeftIcon";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { FC } from "react";

interface Props {
  gameName: string;
  gameProviderSlug: string;
  gameProviderName: string;
}

const GameMobileReturn: FC<Props> = (props) => {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3">
      <div
        onClick={router.back}
        className={
          "w-10 h-10 flex items-center justify-center bg-button-secondary rounded-xl"
        }
      >
        <ProfileArrowLeftIcon className="flex-shrink-0" />
      </div>
      <div className="flex flex-col">
        <Heading type={HeadingTypeEnum.HeadlineFour} tag={"h3"}>
          {props.gameName}
        </Heading>
        <Link href={`/providers/${props.gameProviderSlug}`}>
          <Typography
            className="!text-text-secondary"
            type={TypographyTypeEnum.CaptionTwoSemiBold}
            htmlTag={TypographyHtmlTagEnum.Span}
          >
            {props.gameProviderName}
          </Typography>
        </Link>
      </div>
    </div>
  );
};

export default GameMobileReturn;
