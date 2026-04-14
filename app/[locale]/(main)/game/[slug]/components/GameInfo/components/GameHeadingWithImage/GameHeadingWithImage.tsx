import Image from "next/image";
import Heading from "@/shared/components/Heading/Heading";
import { HeadingTypeEnum } from "@/shared/components/Heading/types/enums/heading-type.enum";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import { Link } from "@/i18n/navigation";
import {getTranslations} from "next-intl/server";

interface Props {
  gameOriginalImageSrc: string;
  gameImageSrc: string;
  gameName: string;
  gameProviderName: string;
  gameProviderSlug: string;
}

const GameHeadingWithImage: FC<Props> = async (props) => {
  const t = await getTranslations();


  return (
    <div className="flex items-center gap-2 lg:gap-3">
      <div className="w-12 h-[52px] rounded-lg border border-components-white overflow-hidden">
        <Image
          width={47}
          height={51}
          src={props.gameImageSrc ? props.gameImageSrc : props.gameOriginalImageSrc}
          alt={props.gameName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-1">
        <Heading
          tag={"h3"}
          type={HeadingTypeEnum.HeadlineFour}
          className="text-text-secondary"
        >
          {props.gameName}
        </Heading>
        <Typography
          type={TypographyTypeEnum.BodyThreeSemiBold}
          htmlTag={TypographyHtmlTagEnum.Div}
        >
          {t('common.by')} {" "}
          <Link href={`/providers/${props.gameProviderSlug}`}>
            <span className="text-text-active">{props.gameProviderName}</span>
          </Link>
        </Typography>
      </div>
    </div>
  );
};

export default GameHeadingWithImage;
