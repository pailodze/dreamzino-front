"use client";

import { FC } from "react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

const AddressInput: FC<Props> = ({ value, onChange, placeholder = "Wallet Address" }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="w-full px-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-white font-montserrat text-[14px] placeholder:text-secondary-divider focus:border-primary/60 outline-none"
  />
);

export default AddressInput;
