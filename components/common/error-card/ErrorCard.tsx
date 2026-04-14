"use client";
import Heading from "@/components/ui/heading/Heading";
import { HeadingTypeEnum } from "@/components/ui/heading/types/enums/heading-type.enum";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant.enum";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size.enum";
import { FC, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

interface Props {
  title: string;
  description: string;
  startContent: ReactNode;
  shouldDisplayRefreshButton?: boolean;
}

const ErrorCard: FC<Props> = (props) => {
  const t = useTranslations();
  const shouldDisplayRefreshButton = props.shouldDisplayRefreshButton ?? true;

  const onRefreshButtonClick = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col w-full items-center gap-4 p-8 rounded-3xl min-h-[calc(100vh-4rem)]">
      {props.startContent}
      {props.title && (
        <Heading type={HeadingTypeEnum.HeadlineTwoBold} tag={"h1"}>
          {t(props.title)}
        </Heading>
      )}
      <Typography
        type={TypographyTypeEnum.BodyFourMedium}
        htmlTag={TypographyHtmlTagEnum.Paragraph}
        className="text-text-secondary text-center"
      >
        {t(props.description)}
      </Typography>
      <div className="flex items-center gap-4 w-full mt-auto md:mt-6">
        {shouldDisplayRefreshButton && (
          <Button
            onClick={onRefreshButtonClick}
            variant={ButtonVariantEnum.Secondary}
            size={ButtonSizeEnum.Md}
            fullWidth={true}
            className="text-white"
          >
            {t('common.refreshPage')}
          </Button>
        )}
        <Button
          href={"/"}
          as={Link}
          fullWidth={true}
          size={ButtonSizeEnum.Md}
          className="text-black"
        >
          {t('common.goToHome')}
        </Button>
      </div>
    </div>
  );
};

export default ErrorCard;
