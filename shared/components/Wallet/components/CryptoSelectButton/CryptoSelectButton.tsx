"use client";
import { FC, ReactNode } from "react";
import { Button as HerouiButton } from "@heroui/button";
import Image from "next/image";
import Typography from "@/shared/components/Typography/Typography";
import { TypographyTypeEnum } from "@/shared/components/Typography/types/enums/typography-type.enum";
import { TypographyHtmlTagEnum } from "@/shared/components/Typography/types/enums/typography-html-tag.enum";
import clsx from "clsx";
import { toKebabCase } from "@/shared/helpers/to-kebab-case.helper";

interface Props {
  cryptoName: string;
  onClick?: () => void;
  isActive: boolean;
  icon?: ReactNode;
  hideLabel?: boolean;
}

const CryptoSelectButton: FC<Props> = (props) => {
  const cryptoImage = props.icon ?? (
    <Image
      src={`/icons/crypto/${toKebabCase(props.cryptoName)}.svg`}
      className="rounded-lg"
      alt="Cryptocurrency icon"
      width="20"
      height="20"
      draggable={false}
    />
  );
  const onPress = () => {
    props.onClick?.();
  };

  return (
    <HerouiButton
      className={clsx('min-h-[32px] border-[1px] border-transparent h-[32px] min-w-0 flex-shrink-0 p-1.5 pr-3 rounded-full', {
        'border-primary': props.isActive,
        'bg-primary/10': props.isActive,
        'bg-elevation-dark': !props.isActive,
      })}
      onPress={onPress}
    >
      <div className="flex items-center gap-1.5">
        {cryptoImage}
        {!props.hideLabel && (
          <span
            className={clsx(
              "font-gilroy font-semibold text-[12px] leading-[18px]",
              {
                "text-[#FFFFFF99]": !props.isActive,
                "text-primary": props.isActive,
              },
            )}
          >
            {props.cryptoName}
          </span>
        )}
      </div>
    </HerouiButton>
  );
};

export default CryptoSelectButton;
