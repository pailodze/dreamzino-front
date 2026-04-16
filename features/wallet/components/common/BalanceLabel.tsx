"use client";

import { FC } from "react";
import { formatCurrency } from "@/lib/format-currency";

interface Props {
  balanceUsd: number;
}

const BalanceLabel: FC<Props> = ({ balanceUsd }) => (
  <div className="flex items-center gap-[18px] font-montserrat font-semibold whitespace-nowrap">
    <span className="text-[12.8px] leading-[17.92px] text-secondary-text">Real Balance:</span>
    <span className="text-[14px] leading-[21px] text-white">$ {balanceUsd}</span>
  </div>
);

export default BalanceLabel;
