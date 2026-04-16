"use client";

import clsx from "clsx";
import { FC, ReactNode } from "react";
import Button from "@/components/ui/button/Button";
import { ButtonSizeEnum } from "@/components/ui/button/types/enums/button-size";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

interface Props {
  variant: "primary" | "cancel";
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  isDisabled?: boolean;
}

const flatOverrides = clsx(
  "!shadow-none ![box-shadow:none] !font-montserrat",
  "data-[hover=true]:!shadow-none data-[hover=true]:![box-shadow:none]",
);

const ModalButton: FC<Props> = ({
  variant,
  onClick,
  children,
  className,
  type,
  isDisabled,
}) => (
  <Button
    fullWidth
    type={type}
    isDisabled={isDisabled}
    variant={variant === "primary" ? ButtonVariantEnum.Primary : ButtonVariantEnum.Ghost}
    size={ButtonSizeEnum.Medium}
    onClick={onClick}
    className={clsx(flatOverrides, "flex-1 rounded-full", className)}
  >
    {children}
  </Button>
);

export default ModalButton;
