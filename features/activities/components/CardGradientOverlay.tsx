import { FC } from "react";
import Image from "next/image";

interface ObjectPosition {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Props {
  bgImage: string;
  objectImage: string;
  objectPosition: ObjectPosition;
}

const CARD_REF_WIDTH = 409;
const CARD_REF_HEIGHT = 180;

const CardGradientOverlay: FC<Props> = ({ bgImage, objectImage, objectPosition }) => (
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
      width={objectPosition.width}
      height={objectPosition.height}
      className="pointer-events-none absolute object-contain"
      style={{
        left: `${(objectPosition.x / CARD_REF_WIDTH) * 100}%`,
        top: `${(objectPosition.y / CARD_REF_HEIGHT) * 100}%`,
        width: `${(objectPosition.width / CARD_REF_WIDTH) * 100}%`,
        height: "auto",
      }}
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
