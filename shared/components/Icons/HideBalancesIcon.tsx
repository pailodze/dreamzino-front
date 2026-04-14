import { FC } from "react";
import { IIconProps } from "@/shared/components/Icons/types/interfaces/icon-props.interface";

const HideBalancesIcon: FC<IIconProps> = (props) => {
  return (
    <svg
      width={props.width ?? "24"}
      height={props.height ?? "24"}
      className={props.className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.6611 3.33203C13.3944 3.33203 14.0715 3.72332 14.4379 4.35807L17.1003 8.97348C17.4661 9.60767 17.4661 10.389 17.1003 11.0238L14.4379 15.6392C14.0715 16.274 13.3944 16.6652 12.6611 16.6652H7.33849C6.60524 16.6652 5.92816 16.274 5.5618 15.6392L2.89933 11.0238C2.53356 10.3896 2.53356 9.60823 2.89933 8.97348L5.5618 4.35807C5.92816 3.72332 6.60524 3.33203 7.33849 3.33203H12.6611ZM9.99981 7.18054C8.40687 7.18054 7.11537 8.47261 7.11537 10.0674C7.11537 11.662 8.40687 12.9542 9.99981 12.9542C11.5928 12.9542 12.8843 11.662 12.8843 10.0674C12.8843 8.47261 11.5928 7.18054 9.99981 7.18054Z"
        fill="#F9F9F9"
      />
    </svg>
  );
};

export default HideBalancesIcon;
