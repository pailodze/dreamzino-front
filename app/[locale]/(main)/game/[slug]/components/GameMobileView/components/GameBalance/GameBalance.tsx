"use client";
import Typography from "@/components/ui/typography/Typography";
import { TypographyTypeEnum } from "@/components/ui/typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/components/ui/typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import { toKebabCase } from "@/lib/to-kebab-case";
import Image from "next/image";
import { IBalance } from "@/types/balance";
import {useTranslations} from "next-intl";

interface Props {
  userActiveCryptoCurrency: string;
  userBalances: IBalance[];
}

const GameBalance: FC<Props> = (props) => {
  const t = useTranslations();
  const imageSrc = `/icons/crypto/${toKebabCase(props.userActiveCryptoCurrency)}.svg`;
  const cryptoBalance = props.userBalances.find(
    (balance) => balance.name === props.userActiveCryptoCurrency,
  );

  return (
    <div className="flex flex-col gap-2">
      <Typography
        type={TypographyTypeEnum.BodyThreeSemiBold}
        htmlTag={TypographyHtmlTagEnum.Div}
      >
        {t('wallet.yourSelectedBalance')}
      </Typography>
      <Typography
        type={TypographyTypeEnum.BodyThreeMedium}
        htmlTag={TypographyHtmlTagEnum.Div}
        className="flex items-center gap-3 !text-text-secondary"
      >
        {t('wallet.balanceDisplayIn')} {" "}
        {cryptoBalance && (
          <div className="flex items-center gap-1">
            <Image
              src={imageSrc}
              alt={`${cryptoBalance.name} Image`}
              width={16}
              height={16}
            />
            <span className='text-text-primary'>{cryptoBalance.balance}</span>
          </div>
        )}
      </Typography>
    </div>
  );
};

export default GameBalance;
