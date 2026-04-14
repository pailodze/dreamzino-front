import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import {FC} from "react";

const PlayIcon: FC<IIconProps> = (props) => {
  return (
      <svg width={props.width ?? '24'} height={props.height ?? '24'} viewBox="0 0 24 24" fill="none"
           xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd"
              d="M18.3048 10.7697L9.26238 5.22259C8.27812 4.61915 7 5.3136 7 6.45326V17.5461C7 18.6858 8.27812 19.3817 9.26238 18.7768L18.3033 13.2297C19.232 12.6626 19.232 11.3382 18.3048 10.7697Z"
              fill="#F9F9F9" stroke="#F9F9F9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>

)
}
export default PlayIcon;