"use client";

import { FC } from "react";
import type { IInfoCard } from "@/types/info-card";
import CrownIcon from "@/components/ui/icons/CrownIcon";

interface Props {
  card: IInfoCard;
}

const InfoCard: FC<Props> = ({ card }) => (
  <div
    className="relative flex-1 overflow-hidden rounded-2xl p-[1px] md:rounded-[22px]"
    style={{
      background:
        "linear-gradient(135deg, rgba(70, 102, 255, 1) 0%, rgba(70, 102, 255, 0.05) 52%, rgba(70, 102, 255, 1) 100%)",
    }}
  >
    <div
      className="relative rounded-[15px] p-4 md:rounded-[21px] md:p-[22px]"
      style={{
        backgroundColor: "rgba(21, 24, 34, 0.9)",
        backdropFilter: "blur(5px)",
      }}
    >
      <div className="absolute inset-0 rounded-[15px] bg-[rgba(148,155,187,0.05)] md:rounded-[21px]" />

      <div className="relative z-10 flex flex-col gap-2 md:gap-[18px]">
        <div className="flex items-center gap-3">
          <CrownIcon size={18} />
          <h4
            className="font-alexandria font-semibold text-[16px] leading-[1.5em] text-white md:text-[18px]"
            style={{ textShadow: "0px 1px 0px rgba(0, 0, 0, 0.5)" }}
          >
            {card.title}
          </h4>
        </div>
        <p className="font-montserrat text-[14px] font-medium leading-[1.5em] text-text-primary md:text-[16px] md:font-normal">
          {card.description}
        </p>
      </div>
    </div>
  </div>
);

export default InfoCard;
