import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const RecentWinIcon: FC<IIconProps> = () => {
    return (
        <svg width="16" height="16" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="6" cy="6" r="6" fill="url(#paint0_linear_2015_15864)" />
            <circle cx="6" cy="6" r="3" fill="black" />
            <defs>
                <linearGradient id="paint0_linear_2015_15864" x1="6" y1="0" x2="6" y2="12" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0ECC68" />
                    <stop offset="1" stopColor="#47CC0E" />
                </linearGradient>
            </defs>
        </svg>

    )
}

export default RecentWinIcon;