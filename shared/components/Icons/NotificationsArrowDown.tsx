import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const NotificationsArrowDown: FC<IIconProps> = (props) => (
    <svg width={props.width ?? '24'} height={props.height ?? '24'} viewBox="0 0 20 20" fill="none"
         xmlns="http://www.w3.org/2000/svg">
      <path d="M6.66602 8.33325L9.99935 11.6666L13.3327 8.33325" stroke="#F9F9F9" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"/>
    </svg>


);

export default NotificationsArrowDown;
