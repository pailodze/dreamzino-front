import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const NavbarDepositIcon: FC<IIconProps> = ({ color = "#1A1726", ...props }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4 11.9059V8.0909C4 6.8429 4.773 5.7249 5.94 5.2839L14.293 2.1299C15.602 1.6369 17 2.6029 17 4.0019V7.3519"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.249 14.1011C17.111 14.1021 17 14.2141 17 14.3521C17 14.4901 17.112 14.6021 17.25 14.6011C17.388 14.6011 17.5 14.4891 17.5 14.3511C17.5 14.2131 17.388 14.1011 17.249 14.1011"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.662 21.0001H18C19.65 21.0001 21 19.6501 21 18.0001V10.3511C21 8.69407 19.657 7.35107 18 7.35107H6C4.895 7.35107 4 8.24607 4 9.35107V12.2571"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 22C4.463 22 2 19.537 2 16.5C2 13.463 4.463 11 7.5 11C10.538 11 13 13.463 13 16.5C13 19.537 10.538 22 7.5 22"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 14.3071V18.6941"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.69288 16.5H5.30688"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default NavbarDepositIcon;