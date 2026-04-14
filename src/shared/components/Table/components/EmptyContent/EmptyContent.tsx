import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import {useTranslations} from "next-intl";

const EmptyContent = () => {
  const t = useTranslations();

  return (
    <div className="flex items-center py-12 flex-col gap-4">
      <Image src="/images/not-found.webp" alt={"Not Found"} width={200} height={200} />
      <Typography
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Span}
        className={'text-text-secondary'}
      >
        {t('common.noDataToDisplay')}
      </Typography>
    </div>
  );
};

export default EmptyContent;