import Typography from "@/shared/components/Typography/Typography";
import {TypographyTypeEnum} from "@/shared/components/Typography/types/enums/typography-type.enum";
import {TypographyHtmlTagEnum} from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import {FC} from "react";
import WarningIcon from "@/shared/components/Icons/WarningIcon";
import {useTranslations} from "next-intl";

interface Props {
  title: string;
  description: string;
}

const WalletWarningSection:FC<Props> = (props) => {
  const t = useTranslations();

  return (
      <div className={'flex gap-1 flex-col p-3 rounded-lg md:max-w-full lg:max-w-80 bg-surface-contrast-light-20'}>
        <div className={'flex gap-1 items-center'}>
          <WarningIcon width={'20px'} height={'20px'}/>
          <Typography type={TypographyTypeEnum.CaptionThreeSemiBold} htmlTag={TypographyHtmlTagEnum.Span}>
            {t(props.title)}
          </Typography>
        </div>
        <Typography color={'text-text-secondary'} type={TypographyTypeEnum.BodyFourMedium} htmlTag={TypographyHtmlTagEnum.Paragraph}>
          {t(props.description)}
        </Typography>
      </div>
  )
}

export default WalletWarningSection