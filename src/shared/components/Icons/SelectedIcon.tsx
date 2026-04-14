import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const SelectedIcon: FC<IIconProps> = (props) => {
    return (
      <svg
        width={props.width ?? "24"}
        height={props.height ?? "24"}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          width="20"
          height="20"
          rx="10"
          transform="matrix(1 0 0 -1 0 20)"
          fill="#0ECC68"
          fillOpacity="0.2"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8.21217 12.2958L14.34 6.16797L15.106 6.934L8.21216 13.8279L5.91406 11.5298L6.6801 10.7638L8.21217 12.2958Z"
          fill="#0ECC68"
        />
      </svg>
    );
}

export default SelectedIcon;