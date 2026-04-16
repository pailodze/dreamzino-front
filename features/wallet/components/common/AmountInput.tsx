"use client";

import { FC } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  symbol?: string;
  placeholder?: string;
}

const AmountInput: FC<Props> = ({ value, onChange, symbol = "$", placeholder = "0.00" }) => (
  <div className="relative">
    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-montserrat font-semibold text-[14px] text-secondary">{symbol}</span>
    <input
      type="number"
      inputMode="decimal"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full pl-8 pr-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-white font-montserrat font-semibold text-[14px] placeholder:text-secondary-divider focus:border-primary/60 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
    />
  </div>
);

export default AmountInput;
