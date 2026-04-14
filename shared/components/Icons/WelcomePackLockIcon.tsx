import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";
import { FC } from "react";

const WelcomePackLockIcon: FC<IIconProps> = (props) => {
  const color = "#9CA3AF";

  return (
      <svg
          width={props.width ?? "29"}
          height={props.height ?? "29"}
          viewBox="0 0 29 35"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_d_2425_215232)">
          <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20.541 25.3737H8.45768C7.12247 25.3737 6.04102 24.2922 6.04102 22.957V14.4987C6.04102 13.1635 7.12247 12.082 8.45768 12.082H20.541C21.8762 12.082 22.9577 13.1635 22.9577 14.4987V22.957C22.9577 24.2922 21.8762 25.3737 20.541 25.3737Z"
              fill={color}
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
          />
          <path
              d="M9.66602 12.0833V8.45833C9.66602 5.78912 11.8301 3.625 14.4993 3.625C17.1686 3.625 19.3327 5.78912 19.3327 8.45833V12.0833"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
          />
        </g>
        <defs>
          <filter
              id="filter0_d_2425_215232"
              x="-4"
              y="0"
              width="37"
              height="37"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
            />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
            />
            <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_2425_215232"
            />
            <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_2425_215232"
                result="shape"
            />
          </filter>
        </defs>
      </svg>
  );
};

export default WelcomePackLockIcon;
