"use client";

import { FC } from "react";
import type { PaymentMethod } from "../../types/payment-method";
import { BrandLogo } from "./BrandLogos";

interface Props {
  method: PaymentMethod;
  onClick: (id: string) => void;
}

const MethodRow: FC<Props> = ({ method, onClick }) => (
  <button
    type="button"
    onClick={() => onClick(method.id)}
    aria-label={`${method.label} — Min. $${method.minAmount} Fee ${method.feePct}%`}
    className="relative flex items-center justify-between w-full px-4 py-3 rounded-[16px] overflow-hidden transition-colors bg-[rgba(148,155,187,0.1)]"
    style={{ border: `1px solid ${method.brandColor}` }}
  >
    <div className="relative flex items-center gap-4">
      <div className="w-[50px] h-[18px] flex items-center justify-center shrink-0">
        <BrandLogo methodId={method.id} className="w-[50px] h-[18px]" />
      </div>
      <div className="flex flex-col items-start gap-0.5">
        <span className="font-montserrat font-semibold text-[14px] leading-[21px] text-white">{method.label}</span>
        <div className="flex items-center gap-2 font-montserrat font-semibold text-[12.8px] leading-[17.92px] text-secondary-text">
          <span>Min. ${method.minAmount}</span>
          <span>Fee {method.feePct}%</span>
        </div>
      </div>
    </div>
    <div className="relative w-7 h-7 flex items-center justify-center shrink-0 text-secondary-icon">
      <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
        <path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </button>
);

export default MethodRow;
