import {FC} from "react";
import {IIconProps} from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const BitcoinCashBackgroundIcon: FC<IIconProps> = (props) => (
  <svg
    width="88"
    height="40"
    className={props.className}
    viewBox="0 0 88 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_f_2221_203420)">
      <ellipse
        cx="28"
        cy="24"
        rx="28"
        ry="25"
        fill="url(#paint0_linear_2221_203420)"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_2221_203420"
        x="-21.2"
        y="-22.2"
        width="98.4"
        height="92.4"
        filterUnits="userSpaceOnUse"
        color-interpolation-filters="sRGB"
      >
        <feFlood flood-opacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          stdDeviation="10.6"
          result="effect1_foregroundBlur_2221_203420"
        />
      </filter>
      <linearGradient
        id="paint0_linear_2221_203420"
        x1="49"
        y1="3.375"
        x2="8.96433"
        y2="45.4125"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#1C1C45" />
        <stop offset="1" stopColor="#5D8C1D" />
      </linearGradient>
    </defs>
  </svg>
);

export default BitcoinCashBackgroundIcon;
