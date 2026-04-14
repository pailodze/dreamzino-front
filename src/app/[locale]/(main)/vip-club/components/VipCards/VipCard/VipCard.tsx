"use client";

import Image from "next/image";

interface VipCardProps {
  title: string;
  description: string;
  image: string;
  bonusId: string;
  onCardClick: (bonusId: string) => void;
  imagePosition?: {
    left?: string;
    top?: string;
    width?: string;
    height?: string;
  };
  imageStyles?: {
    objectFit?: "contain" | "cover";
    objectPosition?: string;
    transform?: string;
  };
}

export default function VipCard({
  title,
  description,
  image,
  bonusId,
  onCardClick,
  imagePosition = {},
  imageStyles = {},
}: VipCardProps) {
  const {
    left = "calc(50% + 0.5px)",
    top = "-64.5px",
    width = "210px",
    height = "148px",
  } = imagePosition;

  const {
    objectFit = "contain",
    objectPosition = "50% 50%",
    transform,
  } = imageStyles;

  return (
    <div className="flex flex-1 items-start justify-center relative shrink-0 w-full md:flex-[0_1_calc(25%-12px)]">
      <div className="backdrop-blur-[50px] bg-elevation flex flex-1 flex-col gap-2.5 h-[220px] items-center justify-end min-h-px min-w-px p-4 relative rounded-xl shrink-0">
        <div className="flex flex-col gap-4 items-center justify-center relative shrink-0 w-full">
          <div className='relative w-[210px] h-[148px]'>
            <Image src={image} alt={'Image'} fill />
          </div>
          <div className="flex flex-col gap-1 items-center justify-center relative shrink-0 w-full">
            <p className="capitalize font-gilroy font-bold leading-6 not-italic relative shrink-0 text-base text-white text-center">
              {title}
            </p>
            {/*<div className="flex flex-col items-center relative shrink-0 w-full">*/}
            {/*  <p className="font-gilroy font-semibold leading-[18px] not-italic relative shrink-0 text-sm text-[#c2c5d6] text-center">*/}
            {/*    {description}*/}
            {/*  </p>*/}
            {/*</div>*/}
          </div>
          {/*<button*/}
          {/*  onClick={() => onCardClick(bonusId)}*/}
          {/*  className="bg-[#100c1c] flex items-center justify-center overflow-clip px-4 py-3 relative rounded-lg shrink-0 w-full hover:bg-[#ffffff14] transition-colors cursor-pointer"*/}
          {/*>*/}
          {/*  <p className="font-gilroy font-semibold leading-4 not-italic relative shrink-0 text-sm text-[#c2c5d6]">*/}
          {/*    View Details*/}
          {/*  </p>*/}
          {/*</button>*/}
        </div>
        {/*<div*/}
        {/*  className="absolute pointer-events-none"*/}
        {/*  style={{*/}
        {/*    left,*/}
        {/*    top,*/}
        {/*    width,*/}
        {/*    height,*/}
        {/*    transform: "translateX(-50%)",*/}
        {/*  }}*/}
        {/*>*/}
        {/*  <img*/}
        {/*    alt=""*/}
        {/*    className="absolute inset-0 max-w-none pointer-events-none size-full"*/}
        {/*    src={image}*/}
        {/*    style={{*/}
        {/*      objectFit,*/}
        {/*      objectPosition,*/}
        {/*      transform,*/}
        {/*    }}*/}
        {/*  />*/}
        {/*</div>*/}
      </div>
    </div>
  );
}
