import { FC } from "react";
import { IIconProps } from "./types/interfaces/icon-props";

const HeaderNotificationIcon: FC<IIconProps> = ({ color = "currentColor", ...props }) => (
  <svg
    width="14"
    height="11"
    viewBox="0 0 14 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="0.75"
      y="0.75"
      width="12.5"
      height="9.5"
      rx="1.25"
      stroke={color}
      strokeWidth="1.5"
    />
    <path
      d="M1.5 2L7 6L12.5 2"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default HeaderNotificationIcon;
