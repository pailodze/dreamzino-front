import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const CloseDialogIcon: FC<IIconProps> = (props) => {
  return (
    <svg
      width={props.width ?? '24'}
      height={props.height ?? '24'}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 8L16 16"
        stroke="#F9F9F9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 8L8 16"
        stroke="#F9F9F9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CloseDialogIcon;
