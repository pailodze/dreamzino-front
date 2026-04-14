import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const SearchIcon: FC<IIconProps> = ({ color = 'white', ...props}) => {
    return (
        <svg width="24" height="24" {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11.0586" cy="11.0588" r="7.06194" stroke={color} strokeOpacity="1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.0033 20.0034L16.0517 16.0518" stroke={color} strokeOpacity="1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default SearchIcon;