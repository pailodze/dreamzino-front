import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const WithdrawIcon: FC<IIconProps> = (props) => {
    return (
        <svg width="24" height="24" {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M16 7H18C19.657 7 21 8.343 21 10V18C21 19.657 19.657 21 18 21H6C4.343 21 3 19.657 3 18V10C3 8.343 4.343 7 6 7H8" fill="white" />
            <path d="M16 7H18C19.657 7 21 8.343 21 10V18C21 19.657 19.657 21 18 21H6C4.343 21 3 19.657 3 18V10C3 8.343 4.343 7 6 7H8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path fillRule="evenodd" clipRule="evenodd" d="M3 16H21H3Z" fill="#373838" />
            <path d="M3 16H21" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 12V3" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 10L12 12L10 10" stroke="#D9D9D9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

    )
}

export default WithdrawIcon