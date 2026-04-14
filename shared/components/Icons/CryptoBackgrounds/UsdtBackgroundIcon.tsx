import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const UsdtBackgroundIcon: FC<IIconProps> = (props) => (
  <svg
    className={props.className}
    width="88"
    height="40"
    viewBox="0 0 88 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_f_2214_185548)">
      <ellipse
        cx="28"
        cy="23"
        rx="28"
        ry="25"
        fill="url(#paint0_linear_2214_185548)"
      />
    </g>
    <defs>
      <filter
        id="filter0_f_2214_185548"
        x="-21.2"
        y="-23.2"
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
          result="effect1_foregroundBlur_2214_185548"
        />
      </filter>
      <linearGradient
        id="paint0_linear_2214_185548"
        x1="49"
        y1="2.375"
        x2="8.96433"
        y2="44.4125"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#1C1C45" />
        <stop offset="1" stopColor="#1BA27A" />
      </linearGradient>
    </defs>
  </svg>
);

export default UsdtBackgroundIcon;
