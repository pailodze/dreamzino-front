"use client";

import { FC } from "react";
import { twMerge } from "tailwind-merge";

interface Props {
  value: string;
  onChange: (value: string) => void;
  symbol?: string;
  placeholder?: string;
  className?: string;
}

const AmountInput: FC<Props> = ({
  value,
  onChange,
  symbol = "$",
  placeholder = "0",
  className,
}) => (
  <div
    className={twMerge(
      "flex items-center w-full h-[52px] rounded-[12px] bg-card px-4 py-2 gap-1",
      "border border-secondary-stroke md:border-0",
      className,
    )}
  >
    <span className="font-alexandria font-semibold text-[18px] leading-[27px] text-white">
      {symbol}
    </span>
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/[^\d.]/g, ""))}
      placeholder={placeholder}
      className="flex-1 min-w-0 bg-transparent outline-none border-0 font-alexandria font-semibold text-[18px] leading-[27px] text-white placeholder:text-secondary-divider [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
    />
  </div>
);

export default AmountInput;
