import { FC } from "react";
import Image from "next/image";

interface Props {
  size?: number;
  className?: string;
  glow?: boolean;
}

const CrownIcon: FC<Props> = ({ size = 20, className, glow }) => (
  <span
    className={className}
    style={
      glow
        ? { filter: "drop-shadow(0px 0px 12px rgba(181, 110, 0, 0.5))" }
        : undefined
    }
  >
    <Image
      src="/images/activities/crown-3d-19d67c.png"
      alt="Crown"
      width={size}
      height={size}
    />
  </span>
);

export default CrownIcon;
