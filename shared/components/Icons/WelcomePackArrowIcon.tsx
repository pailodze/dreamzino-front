import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const WelcomePackArrowIcon: FC<IIconProps> = (props) => {
  return (
      <svg width={props.width ?? "24"} height={props.height ?? "24"} viewBox="0 0 21 20" fill="none"
           xmlns="http://www.w3.org/2000/svg">
        <path d="M17.1673 5.41797L8.00065 14.5846L3.83398 10.418" stroke="#F9F9F9" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

  );
};

export default WelcomePackArrowIcon;
