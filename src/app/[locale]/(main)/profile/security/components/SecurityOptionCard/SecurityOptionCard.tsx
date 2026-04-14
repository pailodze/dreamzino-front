'use client'
import { ReactNode, FC } from "react";
import clsx from "clsx";
import Button from "@/shared/components/Button/Button";
import {ButtonSizeEnum} from "@/shared/components/Button/types/enums/button-size.enum";
import { ButtonVariantEnum } from "@/shared/components/Button/types/enums/button-variant.enum";

interface SecurityOptionCardProps {
  icon?: ReactNode;
  badgeText?: string;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
  className?: string;
  badgeClassName?: string;
  buttonClassName?: string;
  isButtonDisabled?: boolean;
  descriptionClassName?: string;
}

const SecurityOptionCard: FC<SecurityOptionCardProps> = ({
  icon,
  badgeText,
  title,
  description,
  buttonText,
  onClick,
  className,
  badgeClassName,
  buttonClassName,
  isButtonDisabled,
  descriptionClassName,
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  return (

    <div className={clsx("p-3 md:p-4 rounded-[12px] bg-elevation-dark flex flex-col justify-between gap-3 md:gap-6 w-full md:flex-1 min-h-[163px] md:min-h-[192px]", className)}>
      <div className="flex flex-col gap-2 md:gap-3">
        <div className={clsx("flex items-center justify-center rounded-[8px] bg-primary/10 w-[36px] h-[36px] font-gilroy font-semibold text-[14px] leading-[24px] text-primary", badgeClassName)}>
          {icon ?? badgeText}
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="font-gilroy font-bold text-[12px] leading-[16px] md:text-[20px] md:leading-[24px] text-white">{title}</h2>
          <span className={clsx("font-gilroy font-medium text-[10px] leading-[16px] md:text-[12px] md:leading-[16px] text-[#ffffffcc]", descriptionClassName)}>
            {description}
          </span>
        </div>
      </div>
      <Button
        variant={ButtonVariantEnum.Primary}
        size={ButtonSizeEnum.Medium}
        onClick={handleClick}
        isDisabled={isButtonDisabled ?? false}
      >
        {buttonText}
      </Button>
    </div>
  );
};

export default SecurityOptionCard;
