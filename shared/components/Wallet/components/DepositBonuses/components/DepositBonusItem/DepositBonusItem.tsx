import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import { FC } from "react";
import clsx from "clsx";
import Checkbox from "@/shared/components/Wallet/components/DepositBonuses/components/Checkbox/Checkbox";
import {useTranslations} from "next-intl";

interface Props {
  depositBonusId: number;
  depositBonusImageSrc: string;
  depositBonusTitle: string;
  depositBonusProperties: { key: string; value: string }[];
  isDepositBonusActive: boolean;
  onValueChange: (val: boolean, offerId: number) => void;
}

const DepositBonusItem: FC<Props> = (props) => {
  const t = useTranslations();
  return (
    <div
      className={clsx(
        "p-4 border rounded-2xl flex-[0_0_100%] flex-shrink-0 transition-all flex gap-4 h-full w-full",
        {
          "border-stroke-white-20%": !props.isDepositBonusActive,
          "border-stroke-active": props.isDepositBonusActive,
        },
      )}
    >
      <Image
        width={172}
        height={241}
        src={props.depositBonusImageSrc}
        alt={"Deposit Bonus Image"}
        className="w-[172px] h-[241px] rounded-xl"
      />
      <div className="flex flex-col justify-between w-full">
        <div className="flex flex-col gap-3">
          <div className="flex items-center pb-4 justify-between border-b-stroke-light border-b">
            <Typography
              type={TypographyTypeEnum.BodyFirstMedium}
              htmlTag={TypographyHtmlTagEnum.Span}
            >
              {t(props.depositBonusTitle)}
            </Typography>
            <Checkbox
              onValueChange={(val) =>
                props.onValueChange(val, props.depositBonusId)
              }
              isSelected={props.isDepositBonusActive}
            />
          </div>
          <ul className="flex flex-col gap-3">
            {props.depositBonusProperties.map((property) => (
              <li key={property.key} className="flex items-center">
                <Typography
                  type={TypographyTypeEnum.BodyThreeExtraBold}
                  htmlTag={TypographyHtmlTagEnum.Div}
                >
                  {property.key}: {property.value}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DepositBonusItem;
