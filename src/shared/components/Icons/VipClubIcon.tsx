import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import {FC} from "react";

const VipClubIcon: FC<IIconProps> = ({color = 'white', ...props}) => {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M19 6.21518L14.5349 7.80633L14.8007 8.33791C15.1791 9.09556 14.8145 10.0312 13.8349 10.3035C13.8225 10.3076 12.4658 10.6718 12.0537 9.43763L11.6566 8.24465L12.7867 7.11401L9.99794 2.9314L7.20917 7.11401L8.33931 8.24465L7.94217 9.43763C7.68512 10.2077 7.13346 10.4673 6.15579 10.2814C6.04903 10.2294 5.4915 10.2052 5.17608 9.51851C5.00198 9.14043 5.00919 8.71033 5.19513 8.33791L5.46041 7.80682L1 6.21465L2.99005 13.9041H7.66968L9.99794 11.5758L12.3262 13.9041H17.0069L19 6.21518Z"
                fill={color}/>
            <path d="M8.63184 14.4309L9.99562 13.0671L11.3594 14.4309L9.99562 15.7947L8.63184 14.4309Z" fill={color}/>
            <path d="M7.6694 14.959H3.14062V17.0688H9.77925L7.6694 14.959Z" fill={color}/>
            <path d="M16.8544 14.959H12.3257L10.2158 17.0688H16.8544V14.959Z" fill={color}/>
        </svg>

    )
}

export default VipClubIcon;