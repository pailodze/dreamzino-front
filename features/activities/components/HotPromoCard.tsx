"use client";

import { FC } from "react";
import Image from "next/image";
import Button from "@/components/ui/button/Button";
import { ButtonVariantEnum } from "@/components/ui/button/types/enums/button-variant";

export interface IPromoCardData {
  id: string;
  badge: string;
  title: string;
  subtitle?: string;
  bgImage: string;
  objectImage: string;
  objectPosition: { x: number; y: number; width: number; height: number };
  buttonLabel: string;
  onAction?: () => void;
}

interface Props {
  promo: IPromoCardData;
}

const HotPromoCard: FC<Props> = ({ promo }) => (
  <div className="relative h-[153px] w-full flex-shrink-0 overflow-hidden rounded-2xl bg-white md:h-[180px] md:w-[409px] md:rounded-[22px]">
    {/* Background image */}
    <Image src={promo.bgImage} alt="" fill className="object-cover" />

    {/* Dark vignette */}
    <div
      className="pointer-events-none absolute"
      style={{
        right: 0, top: 25, width: 201, height: 175,
        background: "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 1) 37%, rgba(0, 0, 0, 0) 100%)",
      }}
    />

    {/* Object/character image */}
    <Image
      src={promo.objectImage}
      alt=""
      width={promo.objectPosition.width}
      height={promo.objectPosition.height}
      className="pointer-events-none absolute object-contain"
      style={{
        left: `${(promo.objectPosition.x / 409) * 100}%`,
        top: `${(promo.objectPosition.y / 180) * 100}%`,
        width: `${(promo.objectPosition.width / 409) * 100}%`,
        height: "auto",
      }}
    />

    {/* Left radial gradient overlay */}
    <div
      className="absolute left-0 top-0 h-full w-[246px] rounded-l-2xl md:w-[282px] md:rounded-l-[22px]"
      style={{
        background: "radial-gradient(circle at 29% 35%, rgba(21, 24, 34, 1) 52%, rgba(21, 24, 34, 0) 71%)",
      }}
    />

    {/* Content */}
    <div
      className="absolute left-0 top-0 z-10 flex h-full w-[246px] flex-col justify-between md:w-[282px]"
      style={{ padding: "18px 0px 18px 18px" }}
    >
      {/* Top: badge + title */}
      <div className="flex flex-col gap-3 md:gap-[18px]">
        <span className="inline-flex w-fit items-center rounded-lg border border-secondary-stroke bg-card-light px-2 py-1 font-montserrat text-[12.8px] font-semibold leading-[1.4em] text-white">
          {promo.badge}
        </span>
        <div className="flex flex-col gap-1.5">
          <h4
            className="font-alexandria text-[16px] font-semibold leading-[1.5em] text-white md:text-[18px]"
            style={{ textShadow: "0px 1px 0px rgba(0, 0, 0, 0.5)" }}
          >
            {promo.title}
          </h4>
          {promo.subtitle && (
            <p
              className="font-montserrat text-[14px] font-normal leading-[1.5em] text-white md:text-[16px]"
              style={{ textShadow: "0px 1px 0px rgba(0, 0, 0, 0.5)" }}
            >
              {promo.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Bottom: button */}
      <Button
        variant={ButtonVariantEnum.Secondary}
        onClick={promo.onAction}
        className="!w-fit !px-[22px] !py-3 !text-[14px]"
      >
        {promo.buttonLabel}
      </Button>
    </div>
  </div>
);

export default HotPromoCard;
