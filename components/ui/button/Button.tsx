'use client'
import { Button as HeroUIButton } from '@heroui/button';
import clsx from "clsx";
import { CSSProperties, FC } from "react";
import { ButtonSizeEnum } from "./types/enums/button-size";
import { ButtonVariantEnum } from "./types/enums/button-variant";

const sizeStyles: Record<ButtonSizeEnum, string> = {
    [ButtonSizeEnum.Small]: "min-h-8 h-8 py-2 px-6 text-[12px] leading-[16px]",
    [ButtonSizeEnum.Medium]: "min-h-10 h-10 py-2.5 px-6 text-[14px] leading-[21px]",
    [ButtonSizeEnum.Large]: "min-h-12 h-12 py-3 px-16 text-[18px] leading-[27px]",
    [ButtonSizeEnum.MediumTransparent]: "min-h-10 h-10 py-0 px-0  w-auto min-w-auto text-[14px] leading-[21px]",
}

const variantStyles: Record<ButtonVariantEnum, string> = {
    [ButtonVariantEnum.Primary]: clsx(
        "bg-primary text-white font-alexandria font-semibold",
        "shadow-[0_0_27.4px_rgba(70,102,255,0.54),0_4px_4px_rgba(0,0,0,0.25)]",
        "[box-shadow:inset_0_4px_6.3px_rgba(232,236,255,0.26),0_0_27.4px_rgba(70,102,255,0.54),0_4px_4px_rgba(0,0,0,0.25)]",
        "data-[hover=true]:bg-[#4666FF] data-[hover=true]:[background:linear-gradient(0deg,rgba(198,208,255,0.1),rgba(198,208,255,0.1)),#4666FF]",
        "data-[hover=true]:shadow-[0_0_27.4px_#4666FF,0_4px_4px_rgba(0,0,0,0.25)]",
        "data-[hover=true]:[box-shadow:inset_0_4px_6.3px_rgba(232,236,255,0.35),0_0_27.4px_#4666FF,0_4px_4px_rgba(0,0,0,0.25)]",
        "data-[disabled=true]:opacity-50",
    ),
    [ButtonVariantEnum.Secondary]: clsx(
        "bg-primary text-white font-montserrat font-semibold",
        "shadow-[0_0_27.4px_rgba(39,65,193,1),0_4px_4px_rgba(0,0,0,0.25)]",
        "data-[hover=true]:bg-[#4666FF] data-[hover=true]:[background:linear-gradient(0deg,rgba(198,208,255,0.1),rgba(198,208,255,0.1)),#4666FF]",
        "data-[hover=true]:shadow-[0_0_27.4px_#4666FF,0_4px_4px_rgba(0,0,0,0.25)]",
        "data-[disabled=true]:opacity-50",
    ),
    [ButtonVariantEnum.Ghost]: clsx(
        "bg-card-light text-white font-alexandria font-medium",
        "data-[hover=true]:[background:linear-gradient(0deg,rgba(198,208,255,0.1),rgba(198,208,255,0.1)),#363D54]",
        "data-[disabled=true]:opacity-50",
    ),
    [ButtonVariantEnum.Transparent]: clsx(
      "font-montserrat font-semibold text-white hover:text-text-primary transition-colors bg-transparent", 
    ),
}

interface Props {
    variant?: ButtonVariantEnum;
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    size?: ButtonSizeEnum;
    type?: "button" | "submit" | "reset";
    isLoading?: boolean;
    isDisabled?: boolean;
    style?: CSSProperties;
    as?: React.ElementType;
    href?: string;
    fullWidth?: boolean;
    icon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button: FC<Props> = (props) => {
    const size = props.size ?? ButtonSizeEnum.Medium;
    const variant = props.variant ?? ButtonVariantEnum.Primary;

    return (
        <HeroUIButton
            as={props.as}
            fullWidth={props.fullWidth}
            href={props.href}
            startContent={props.icon}
            endContent={props.rightIcon}
            type={props.type}
            onPress={() => props.onClick?.()}
            style={props.style}
            className={clsx(
                "rounded-full transition-all duration-200 data-[hover=true]:!opacity-100",
                sizeStyles[size],
                variantStyles[variant],
                props.className,
            )}
            isLoading={props.isLoading}
            isDisabled={props.isDisabled}
        >
            {props.children}
        </HeroUIButton>
    );
}

export default Button;
