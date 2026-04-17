"use client";

import { CSSProperties, FC } from "react";
import type { PaymentMethod } from "../../types/payment-method";
import type { PaymentMethodId } from "../../types/payment-method-id";
import { BrandLogo } from "./BrandLogos";

interface Props {
  method: PaymentMethod;
  onClick: (id: PaymentMethodId) => void;
}

const METHOD_BORDER_GRADIENTS: Record<string, string> = {
  visa:
    "linear-gradient(127.72deg, rgba(36, 74, 255, 0.5) -0.96%, rgba(20, 52, 203, 0.025) 58.78%, rgba(36, 74, 255, 0.5) 99.36%)",
  mastercard:
    "linear-gradient(127.72deg, rgba(237, 0, 6, 0.5) -0.96%, rgba(255, 94, 0, 0.025) 58.78%, rgba(249, 160, 0, 0.5) 99.36%)",
  "open-banking":
    "linear-gradient(127.72deg, rgba(0, 192, 125, 0.5) -0.96%, rgba(0, 192, 125, 0.025) 58.78%, rgba(0, 0, 0, 0.5) 99.36%)",
  crypto:
    "linear-gradient(127.72deg, rgba(234, 186, 53, 0.5) -0.96%, rgba(251, 188, 4, 0.025) 58.78%, rgba(0, 0, 0, 0.5) 99.36%)",
  "apple-pay":
    "linear-gradient(127.72deg, rgba(0, 122, 255, 0.5) -0.96%, rgba(0, 122, 255, 0.025) 58.78%, rgba(0, 0, 0, 0.5) 99.36%)",
};

const MethodRow: FC<Props> = ({ method, onClick }) => {
  const gradient = METHOD_BORDER_GRADIENTS[method.id];

  const style: CSSProperties = ({ "--wallet-method-gradient": gradient } as CSSProperties);

  return (
    <button
      type="button"
      onClick={() => onClick(method.id)}
      aria-label={`${method.label} — Min. $${method.minAmount} Fee ${method.feePct}%`}
      className={`relative flex items-center justify-between w-full px-4 py-3 md:p-4 rounded-[16px] overflow-hidden transition-colors bg-[#949BBB1A] ${gradient ? "wallet-method-gradient-border" : ""}`}
      style={style}
    >
      <div className="relative flex items-center gap-4 md:gap-3">
        <div className="h-4 w-[50px] md:h-[12px] md:w-[38px] flex items-center justify-center shrink-0">
          <BrandLogo methodId={method.id} className="h-full w-full" />
        </div>

        <div className="flex flex-col items-start gap-0.5 md:hidden">
          <span className="font-montserrat font-semibold text-[14px] leading-[21px] text-white">
            {method.label}
          </span>
          <div className="flex items-center gap-2 font-montserrat font-semibold text-[12.8px] leading-[17.92px] text-secondary">
            <span>${method.minAmount} - ${method.maxAmount.toLocaleString()}</span>
            <span>Fee {method.feePct}%</span>
          </div>
        </div>

        <span className="hidden md:block font-alexandria font-medium text-[16px] leading-[24px] text-white whitespace-nowrap">
          {method.label}
        </span>
      </div>

      <div className="relative flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 font-montserrat font-semibold text-[14px] leading-[21px] text-secondary whitespace-nowrap">
          <span>Min. ${method.minAmount}</span>
          <span>Fee {method.feePct}%</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-card-light flex items-center justify-center shrink-0 text-secondary-icon">
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
            <path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </button>
  );
};

export default MethodRow;
