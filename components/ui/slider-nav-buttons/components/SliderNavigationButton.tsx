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
        "w-8 h-8 p-0 min-w-0 flex items-center justify-center cursor-pointer rounded-full",
        "bg-[#1F2432] hover:bg-[#252b3b]",
        "text-[#C6D0FF] [&_svg]:text-current [&_svg]:w-6 [&_svg]:h-6",
        "disabled:text-white/[0.36] disabled:[&_svg]:text-white/[0.36] disabled:cursor-not-allowed",
        props?.className,
      )}
    >
      {props.icon}
    </Button>
  );
};

export default SliderNavigationButton;
