import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import clsx from "clsx";
import { FC } from "react";
import { getTranslations } from "next-intl/server";

interface Props {
  isClammable: boolean;
  isLocked: boolean;
  percentageReward: number;
  index: number;
}

const WelcomePackCardTitle: FC<Props> = async (props) => {
  const t = await getTranslations();

  const labels = ["First Deposit", "Second Deposit", "Third Deposit", "Fourth Deposit"];
  const label = labels[props.index];

  return (
      <div className="flex flex-col gap-2 items-center">
        <Typography
            className={clsx({ uppercase: props.isClammable })}
            color={props.isLocked ? "text-text-secondary" : "text-text-active"}
            type={TypographyTypeEnum.BodySecondBold}
            htmlTag={TypographyHtmlTagEnum.Span}
        >
          {t(label)}
        </Typography>
        <Typography
            color={props.isLocked ? "text-text-secondary" : "text-text-primary"}
            type={TypographyTypeEnum.BodyFirstBlack}
            htmlTag={TypographyHtmlTagEnum.Span}
        >
          {props.percentageReward}% {t('welcomePack.bonus')}
        </Typography>
      </div>
  );
};

export default WelcomePackCardTitle;
