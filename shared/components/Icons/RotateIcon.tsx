import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const RotateIcon: FC<IIconProps> = (props) => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M23.0817 11.0001L26.7483 7.33341L23.0817 3.66675" stroke="#FBCE04" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.9183 33L17.2516 36.6667L20.9183 40.3333" stroke="#FBCE04" strokeWidth="2" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path
            d="M32.4022 11.6802C35.0331 14.3312 36.6666 17.9703 36.6666 22C36.6666 30.0997 30.0996 36.6667 21.9999 36.6667C20.5589 36.6667 19.1711 36.4503 17.8547 36.0635"
            stroke="#FBCE04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M11.4656 32.1969C8.90992 29.5569 7.33325 25.9636 7.33325 21.9999C7.33325 13.9003 13.9003 7.33325 21.9999 7.33325C23.4409 7.33325 24.8288 7.54959 26.1451 7.93642"
            stroke="#FBCE04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default RotateIcon;