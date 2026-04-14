import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";

interface HeartIconProps extends IIconProps {
  filled?: boolean;
}

const HeartIcon: FC<HeartIconProps> = (props) => (
  <svg
    height={props.height ?? "20"}
    width={props.width ?? "20"}
    className={props.className}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.0013 17.7917L8.79297 16.6917C4.5013 12.8 1.66797 10.2333 1.66797 7.08333C1.66797 4.51667 3.68464 2.5 6.2513 2.5C7.7013 2.5 9.09297 3.175 10.0013 4.24167C10.9096 3.175 12.3013 2.5 13.7513 2.5C16.318 2.5 18.3346 4.51667 18.3346 7.08333C18.3346 10.2333 15.5013 12.8 11.2096 16.7L10.0013 17.7917Z"
      fill={props.filled ? "currentColor" : "#8384A5"}
    />
  </svg>
);

export default HeartIcon;
