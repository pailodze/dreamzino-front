import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const FavoriteIcon: FC<IIconProps> = ({color = 'white', ...props}) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path fillRule="evenodd" clipRule="evenodd"
              d="M10 14.3625L5.14917 16.6667L6.15667 11.5667L2.5 7.82667L7.64917 7.18417L10 2.5L12.3508 7.18417L17.5 7.82667L13.8433 11.5667L14.8508 16.6667L10 14.3625Z"
              fill={color} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>

)

export default FavoriteIcon;