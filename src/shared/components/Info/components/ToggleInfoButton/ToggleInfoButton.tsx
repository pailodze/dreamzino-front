import { FC } from "react";
import LineIcon from "@/shared/components/Icons/LineIcon";
import clsx from "clsx";

interface Props {
  isOpen: boolean;
  onClick: () => void;
}

const ToggleInfoButton: FC<Props> = (props) => {
  return (
    <div
      onClick={props.onClick}
      className="bg-surface-contrast-light-20 relative shrink-0 w-10 h-10 flex items-center justify-center cursor-pointer rounded-[8px]"
    >
      <LineIcon className={"absolute"} />
      <LineIcon
        className={clsx("transition-all absolute", {
          "rotate-[-90deg]": props.isOpen,
        })}
      />
    </div>
  );
};

export default ToggleInfoButton;
