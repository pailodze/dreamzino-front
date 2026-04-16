"use client";

import { FC } from "react";

interface Props {
  min: number;
  max: number;
}

const MinMaxBadge: FC<Props> = ({ min, max }) => (
  <div className="px-3 py-1.5 rounded-lg bg-card-light font-montserrat font-semibold text-[12.8px] leading-[18px] text-secondary">
    Min - Max ${min} - ${max}
  </div>
);

export default MinMaxBadge;
