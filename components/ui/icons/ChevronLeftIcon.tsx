import { IIconProps } from "@/components/ui/icons/types/interfaces/icon-props";
import clsx from "clsx";
import { FC } from "react";

const ChevronLeftIcon: FC<IIconProps> = ({ color = "#C6D0FF", ...props }) => {
    return (
        <svg className={clsx(props.className)} width={props.width ?? "8"} height={props.height ?? "14"} viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M0 7.00733C0 6.85205 0.0255961 6.70647 0.0767884 6.5706C0.127168 6.43473 0.2133 6.30857 0.335186 6.19211L5.97242 0.80581C6.19588 0.592299 6.4754 0.49059 6.811 0.500683C7.14578 0.51 7.4249 0.621414 7.64836 0.834925C7.87181 1.04844 7.98354 1.32018 7.98354 1.65015C7.98354 1.98012 7.87181 2.25186 7.64836 2.46537L2.8948 7.00733L7.67883 11.5784C7.90229 11.7919 8.00914 12.059 7.99939 12.3797C7.98882 12.6995 7.87181 12.9662 7.64836 13.1797C7.4249 13.3932 7.1405 13.5 6.79515 13.5C6.44981 13.5 6.16541 13.3932 5.94195 13.1797L0.335186 7.82255C0.2133 7.70609 0.127168 7.57993 0.0767884 7.44406C0.0255961 7.30819 0 7.16261 0 7.00733Z"
                fill={color}
                fillOpacity="0.5"
            />
        </svg>
    );
};

export default ChevronLeftIcon;
