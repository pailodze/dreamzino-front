import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const CashbackIcon: FC<IIconProps> = ({color = '#73768C', ...props}) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M5 12.5002H5.83333" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.1641 5.83317H14.9974" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.52431 10.64C7.998 10.1137 7.79246 9.34662 7.9851 8.62767C8.17774 7.90873 8.7393 7.34717 9.45824 7.15453C10.1772 6.96189 10.9443 7.16744 11.4706 7.69374" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.33333 15.0002H5C3.61929 15.0002 2.5 13.8809 2.5 12.5002V5.8335C2.5 4.45278 3.61929 3.3335 5 3.3335H15C16.3807 3.3335 17.5 4.45278 17.5 5.8335V8.3335" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10.8359 11.25V17C10.8369 17.7362 12.3283 18.3333 14.1693 18.3333C16.0102 18.3333 17.5017 17.7362 17.5026 17L17.5017 11.25" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.5017 11.25C17.5017 11.9402 16.0093 12.5 14.1683 12.5C12.3274 12.5 10.8359 11.9402 10.8359 11.25C10.8359 10.5589 12.3293 10 14.1693 10C16.0093 10 17.5017 10.5598 17.5026 11.25" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.5017 14.1665C17.5017 14.8567 16.0093 15.4165 14.1683 15.4165C12.3274 15.4165 10.8359 14.8567 10.8359 14.1665" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

export default CashbackIcon;
