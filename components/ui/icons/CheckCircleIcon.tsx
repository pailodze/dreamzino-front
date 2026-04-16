import { FC, SVGProps } from "react";

const CheckCircleIcon: FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="9" cy="9" r="9" fill="currentColor"/>
        <path d="M5 9L8 12L13 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default CheckCircleIcon;
