import { FC } from "react";

interface Props {
  color?: string;
}

const RewardIcon: FC<Props> = ({ color = "#7D7D7D" }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M20 8H4C3.448 8 3 8.448 3 9V11C3 11.552 3.448 12 4 12H20C20.552 12 21 11.552 21 11V9C21 8.448 20.552 8 20 8Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 21V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.6947 6.61133C14.6167 7.73333 12.9197 7.99933 12.0977 7.99933" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.0993 7.99914C12.0993 7.99914 11.6053 4.88314 12.8203 3.61914" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.6953 6.6115C16.4893 5.7855 16.4893 4.4455 15.6953 3.6195C14.9013 2.7935 13.6143 2.7935 12.8203 3.6195" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.30469 6.61133C9.38269 7.73333 11.0797 7.99933 11.9017 7.99933" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.9007 7.99914C11.9007 7.99914 12.3947 4.88314 11.1797 3.61914" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.30253 6.6115C7.50853 5.7855 7.50853 4.4455 8.30253 3.6195C9.09653 2.7935 10.3835 2.7935 11.1775 3.6195" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M19 12V20C19 20.552 18.552 21 18 21H6C5.448 21 5 20.552 5 20V12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>

);

export default RewardIcon;
