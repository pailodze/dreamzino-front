import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const ArrowDown: FC<IIconProps> = (props) => {
    return (
        <svg className={props.className} width={props.width ?? '24'} height={props.height ?? '24'} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 10L12 14L16 10" stroke="#F9F9F9" strokeWidth="1.8" strokeLinecap="round"
                  strokeLinejoin="round"/>
        </svg>

    )
}

export default ArrowDown;