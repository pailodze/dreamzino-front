import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";
import { FC } from "react";

const ChevronDownIcon: FC<IIconProps> = ({ color = 'white', ...props }) => {
    return (
        <svg className={clsx(props.className)} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 9.99902L12 13.999L16 9.99902" stroke={color} strokeOpacity="1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default ChevronDownIcon;