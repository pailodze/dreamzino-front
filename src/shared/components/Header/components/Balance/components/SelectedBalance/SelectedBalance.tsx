import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import ArrowDown from "@/shared/components/Icons/ArrowDown";
import { FC } from "react";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";
import { formatNumber } from "@/shared/helpers/format-number";
import { CRYPTO_GRADIENT_BACKGROUND_MAP } from "@/shared/components/Header/components/Balance/constants/crypto-gradient-background-map.constant";
import { CryptoNamesEnum } from "@/shared/types/enums/crypto-names.enum";
import { usePathname } from "@/i18n/navigation";

interface Props {
  selectedBalanceName: CryptoNamesEnum;
  selectedBalanceAmount: number;
  selectedBalanceDigitsInfo: string;
}

const SelectedBalance: FC<Props> = (props) => {
  const pathName = usePathname();
  const inGameView =
    (pathName.includes("game") || pathName.includes("sports")) &&
    !pathName.includes("crash-games");

  const imageSrc = `/icons/crypto/${toKebabCase(props.selectedBalanceName)}.svg`;

  return (
    <div className="flex pl-2 min-w-0 h-full items-center justify-center gap-2 relative overflow-hidden">
      <div className="-z-10 absolute left-0 w-14 h-[32px] md:h-10 [&_svg]:rounded-xl">
        {CRYPTO_GRADIENT_BACKGROUND_MAP[props.selectedBalanceName]?.background}
      </div>
      <Image width={20} height={20} src={imageSrc} alt={"Tron Icon"} />
      <div className="flex items-center justify-center gap-1">
        <Typography
          type={TypographyTypeEnum.LabelTwoMedium}
          htmlTag={TypographyHtmlTagEnum.Span}
          className="text-text-primary block md:w-fit max-w-[72px] truncate"
        >
          {inGameView
            ? "In Game"
            : formatNumber(
                props.selectedBalanceAmount,
                props.selectedBalanceAmount > 0
                  ? props.selectedBalanceDigitsInfo
                  : "1.2-2",
                "en-us",
              )}
        </Typography>
        <ArrowDown />
      </div>
    </div>
  );
};

export default SelectedBalance;
