import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";
import { FC } from "react";

const CloseIcon: FC<IIconProps> = (props) => {
    return (
        <svg className={clsx(props.className)} width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.75 0.75L9.75 9.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0.75 9.75L9.75 0.75" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default CloseIcon;