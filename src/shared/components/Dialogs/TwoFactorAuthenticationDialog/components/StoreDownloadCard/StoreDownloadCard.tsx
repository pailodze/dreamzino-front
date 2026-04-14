'use client';
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import Link from "next/link";
import { FC, ReactNode } from "react";
import { useTranslations } from "next-intl";

interface Props {
  title: string;
  href: string;
  icon: ReactNode;
}

const StoreDownloadCard: FC<Props> = (props) => {
  const t = useTranslations();

  return (
    <Link
      target="_blank"
      href={props.href}
      className="rounded-xl flex-1 py-3 px-4 bg-surface-contrast-light-15 cursor-pointer"
    >
      <div className="flex items-center gap-2">
        {props.icon}
        <div className="flex flex-col gap-1">
          <Typography
            type={TypographyTypeEnum.CaptionThreeMedium}
            htmlTag={TypographyHtmlTagEnum.Div}
            className={"text-text-contrast"}
          >
            {t('security.freeDownload')}
          </Typography>
          <Typography
            type={TypographyTypeEnum.CaptionThreeSemiBold}
            htmlTag={TypographyHtmlTagEnum.Div}
          >
            {props.title}
          </Typography>
        </div>
      </div>
    </Link>
  );
};

export default StoreDownloadCard;
