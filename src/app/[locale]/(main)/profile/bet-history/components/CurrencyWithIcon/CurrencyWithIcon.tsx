import { FC } from "react";
import Image from "next/image";
import { formatNumber } from "@/shared/helpers/format-number";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";

interface Props {
  currencyName: string;
  amount: number;
}

const CurrencyWithIcon: FC<Props> = (props) => {
  const iconSrc = toKebabCase(
    `/icons/crypto/${toKebabCase(props.currencyName)}.svg`,
  );
  const iconAlt = `${props.currencyName} Icon`;

  return (
    <div className="flex items-center gap-1">
      <Image width={16} height={16} src={iconSrc} alt={iconAlt} />
      {formatNumber(props.amount, "1.2-8")}
    </div>
  );
};

export default CurrencyWithIcon;
