import { IIconProps } from "@/components/ui/icons/types/interfaces/icon-props";
import clsx from "clsx";
import { FC } from "react";

const LockIcon: FC<IIconProps> = ({ color = "#C6D0FF", ...props }) => (
    <svg
        width={props.width ?? "12"}
        height={props.height ?? "14"}
        className={clsx(props.className)}
        viewBox="0 0 12 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2.5 4.2V3.5a3.5 3.5 0 1 1 7 0v.7h.6a1.4 1.4 0 0 1 1.4 1.4v7a1.4 1.4 0 0 1-1.4 1.4H1.9A1.4 1.4 0 0 1 .5 12.6v-7a1.4 1.4 0 0 1 1.4-1.4h.6ZM4 3.5a2 2 0 1 1 4 0v.7H4v-.7Zm2 3.9a1.4 1.4 0 0 0-.7 2.61V11.2a.7.7 0 0 0 1.4 0v-1.19A1.4 1.4 0 0 0 6 7.4Z"
            fill={color}
            fillOpacity="0.5"
        />
    </svg>
);

export default LockIcon;
