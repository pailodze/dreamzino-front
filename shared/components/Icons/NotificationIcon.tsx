import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import clsx from "clsx";
import { FC } from "react";

const NotificationIcon: FC<IIconProps> = ({ color = "#7D7D7D", ...props }) => {
  return (
    <svg
      width="24"
      height="24"
      className={clsx(props.className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M9.50928 18.0039V18.5161C9.50928 19.1766 9.77179 19.81 10.239 20.2768C10.7062 20.7437 11.3398 21.0057 12.0003 21.0052V21.0052C12.6609 21.0054 13.2945 20.7432 13.7617 20.2762C14.2289 19.8092 14.4914 19.1757 14.4914 18.5151V18.0039"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.9494 18.0023C19.0837 18.0023 20.0032 17.0828 20.0032 15.9485V15.9485C20.0028 15.3723 19.774 14.8197 19.367 14.4118L18.0024 13.0483V8.99859C18.0024 5.6835 15.315 2.99609 11.9999 2.99609V2.99609C8.68483 2.99609 5.99742 5.6835 5.99742 8.99859V13.0483L4.63285 14.4118C4.22583 14.8197 3.99704 15.3723 3.99658 15.9485V15.9485C3.99658 16.4932 4.21297 17.0156 4.59814 17.4008C4.98331 17.786 5.50572 18.0023 6.05044 18.0023H17.9494Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default NotificationIcon;