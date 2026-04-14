import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const DepositChevronRightIcon: FC<IIconProps> = (props) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6.66602 10.6673L9.33268 8.00065L6.66602 5.33398" stroke="white" strokeOpacity="0.6"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default DepositChevronRightIcon;