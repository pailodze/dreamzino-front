'use client';

import Image from "next/image";
import { FC } from "react";

interface Props {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  imageTopOffset?: number;
}

const VipBonusCard: FC<Props> = ({
  title,
  description,
  imageSrc,
  imageAlt,
  buttonText = "View details",
  onButtonClick,
  imageTopOffset = -66,
}) => {
  return (
    <div
      className="relative flex flex-col justify-end items-center p-4 gap-y-[62px] w-[395px] md:w-[430px] h-[241px] rounded-xl isolate"
      style={{
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(50px)',
      }}
    >
      <div
        className="absolute left-1/2 -translate-x-1/2 w-[198px] h-[183px] flex items-center justify-center"
        style={{ top: `${imageTopOffset}px` }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          width={198}
          height={183}
          className="object-contain"
        />
      </div>

      <div className="flex flex-col justify-center items-center gap-4 w-full z-0">
        <div className="flex flex-col justify-center items-center gap-1 w-full">
          <h3 
            className="text-center font-gilroy font-bold capitalize text-[#F9F9F9]"
            style={{
              fontSize: '20px',
              lineHeight: '24px',
            }}
          >
            {title}
          </h3>

          <p 
            className="text-center font-gilroy"
            style={{
              fontSize: '14px',
              lineHeight: '18px',
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            {description}
          </p>
        </div>

        <button
          onClick={onButtonClick}
          className="flex font-gilroy font-bold flex-row justify-center items-center px-8 py-3 gap-2 w-full h-11 rounded-[10px] transition-all hover:scale-[1.02]"
          style={{
            background: '#FFFFFF14',
          }}
        >
          <span
            style={{
              fontSize: '14px',
              lineHeight: '20px',
              color: '#FFFFFF',
            }}
          >
            {buttonText}
          </span>
        </button>
      </div>
    </div>
  );
};

export default VipBonusCard;
