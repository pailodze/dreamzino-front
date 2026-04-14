import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";
import { FC } from "react";

const PlusIcon: FC<IIconProps> = (props) => {
    return (
        <svg className={clsx(props.className)} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.83203 10.0007H14.1654" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9.9987 14.1673V5.83398" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default PlusIcon;