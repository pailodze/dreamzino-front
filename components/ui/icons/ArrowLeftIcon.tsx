import {FC} from "react";
import {IIconProps} from "@/components/ui/icons/types/interfaces/icon-props";

const ArrowLeftIcon: FC<IIconProps> = (props) => {
  return (
      <svg width={props.width ?? "24"} height={props.height ?? "24"} viewBox="0 0 24 24" fill="none"
           xmlns="http://www.w3.org/2000/svg">
        <path d="M14 8L10 12L14 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
  );
};

export default ArrowLeftIcon;
