import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const LineIcon: FC<IIconProps> = (props) => (
  <svg
    className={props.className}
    width={props.width ?? "14"}
    height={props.width ?? "2"}
    viewBox="0 0 14 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 1H13"
      stroke="#F9F9F9"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default LineIcon;
