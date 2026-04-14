import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";

const LogoutIcon: FC<IIconProps> = (props) => {
  return (
    <svg
      width={props.width ?? 24}
      height={props.height ?? 24}
      className={clsx(props.className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.79448 21H10.1963C13.1524 21 15 19.2 15 16.32V12.675H9.22634C8.84759 12.675 8.53351 12.369 8.53351 12C8.53351 11.631 8.84759 11.325 9.22634 11.325H15V7.68C15 4.8 13.1524 3 10.1963 3H7.80371C4.8476 3 3.00003 4.8 3.00003 7.68V16.32C2.9908 19.2 4.83837 21 7.79448 21Z"
        fill="#8384A5"
      />
      <path
        d="M18.8071 12.7322L17.0322 14.7529C16.9035 14.8993 16.8435 15.0848 16.8435 15.2703C16.8435 15.4558 16.9035 15.651 17.0322 15.7877C17.2808 16.0708 17.6924 16.0708 17.9411 15.7877L20.8135 12.5174C21.0622 12.2343 21.0622 11.7657 20.8135 11.4826L17.9411 8.21233C17.6924 7.92922 17.2808 7.92922 17.0322 8.21233C16.7835 8.49543 16.7835 8.96401 17.0322 9.24711L18.8071 11.2679H15V12.7322H18.8071Z"
        fill="#8384A5"
      />
    </svg>
  );
};

export default LogoutIcon;
