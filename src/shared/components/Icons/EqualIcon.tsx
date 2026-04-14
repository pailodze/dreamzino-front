import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const EqualIcon: FC<IIconProps> = (props) => {
  return (
      <svg width={props.width ?? "24"} height={props.height ?? "24"} viewBox="0 0 7 6" fill="none"
           xmlns="http://www.w3.org/2000/svg">
        <path d="M0.281094 2.106V0.706H6.73509V2.106H0.281094ZM0.281094 5.494V4.094H6.73509V5.494H0.281094Z"
              fill="#F9F9F9"/>
      </svg>


  );
};

export default EqualIcon;
