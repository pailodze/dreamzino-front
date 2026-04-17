import { FC } from "react";
import Image from "next/image";

interface Props {
  bgImage: string;
  objectImage: string;
}

const CardGradientOverlay: FC<Props> = ({ bgImage, objectImage }) => (
  <>
    <Image src={bgImage} alt="" fill className="object-cover" />

    <div
      className="pointer-events-none absolute"
      style={{
        right: 0, top: 25, width: 201, height: 175,
        background: "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 1) 37%, rgba(0, 0, 0, 0) 100%)",
      }}
    />

    <Image
      src={objectImage}
      alt=""
      width={194}
      height={158}
      className="pointer-events-none absolute right-0 top-0 h-full w-auto object-contain"
    />

    <div
      className="absolute left-0 top-0 h-full w-[246px] rounded-l-2xl md:w-[282px] md:rounded-l-[22px]"
      style={{
        background: "radial-gradient(circle at 29% 35%, rgba(21, 24, 34, 1) 52%, rgba(21, 24, 34, 0) 67%)",
      }}
    />
  </>
);

export default CardGradientOverlay;
