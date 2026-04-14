import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";

const MarkAsReadIcon: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 24}
    height={props.height ?? 24}
    className={clsx(props.className)}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.9762 4.45728L7.99817 9.41734L5.97266 7.39183"
      stroke="#8384A5"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.5232 6.74426C14.1285 9.40603 12.7509 12.1212 10.2455 13.2047C7.73996 14.2882 4.81808 13.4323 3.29323 11.1681C1.76838 8.90401 2.07361 5.87468 4.01948 3.96025C5.96535 2.04582 8.99925 1.78998 11.2382 3.35151"
      stroke="#8384A5"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default MarkAsReadIcon;
