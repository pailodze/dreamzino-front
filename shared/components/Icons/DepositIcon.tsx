import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const DepositIcon: FC<IIconProps> = ({ color = "#7D7D7D", ...props }) => {
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12.0051 3C15.5965 3 18.5079 5.91136 18.5079 9.50271C18.5079 13.0941 15.5965 16.0054 12.0051 16.0054C8.4138 16.0054 5.50244 13.0941 5.50244 9.50271C5.50244 5.91136 8.4138 3 12.0051 3"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.00293 16.008H17.0071"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0051 7.02636V6.20062"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0051 11.9819V12.8076"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5731 11.3922C10.7853 11.7544 11.1723 11.9783 11.5921 11.9818H12.5004C13.0952 11.9967 13.6041 11.5577 13.6767 10.9672C13.7493 10.3767 13.3618 9.82747 12.7812 9.69785L11.2337 9.30893C10.6598 9.17447 10.279 8.6298 10.3497 8.04464C10.4205 7.45949 10.9201 7.02125 11.5095 7.02741H12.4178C12.838 7.03025 13.2255 7.2543 13.4376 7.61698"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.0086 12.0039H19.0081C20.1132 12.0039 21.009 12.8997 21.009 14.0047V19.0068C21.009 20.1119 20.1132 21.0077 19.0081 21.0077H5.0023C3.89727 21.0077 3.00146 20.1119 3.00146 19.0068V14.0047C3.00146 12.8997 3.89727 12.0039 5.0023 12.0039H6.00183"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default DepositIcon;