import { FC, ReactNode } from "react";
import { Button } from "@heroui/button";
import clsx from "clsx";

export interface Props {
  onClick: () => void;
  isDisabled: boolean;
  icon: ReactNode;
  className?: string;
  "aria-label"?: string;
}

const SliderNavigationButton: FC<Props> = (props) => {
  return (
    <Button
      aria-label={props["aria-label"]}
      disabled={props.isDisabled}
      onPress={() => props.onClick()}
      className={clsx(
        "w-8 h-8 p-0 min-w-0 flex items-center justify-center cursor-pointer rounded-lg",
        "backdrop-blur-[20px] shadow-[0_8px_25px_rgba(5,3,14,0.45)]",
        "bg-elevation hover:bg-[#241c38]",
        "text-white [&_svg]:text-current [&_svg]:w-6 [&_svg]:h-6",
        "disabled:bg-[#100C1C] disabled:text-white/25 disabled:[&_svg]:text-white/25 disabled:cursor-not-allowed",
        props?.className,
      )}
    >
      {props.icon}
    </Button>
  );
};

export default SliderNavigationButton;
