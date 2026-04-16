"use client";

import { FC } from "react";
import Image from "next/image";
import type { ICrypto } from "../../types/crypto";

interface Props {
  cryptos: ICrypto[];
  selected: string | null;
  onSelect: (slug: string) => void;
}

const CryptoSelect: FC<Props> = ({ cryptos, selected, onSelect }) => {
  const current = cryptos.find((c) => c.slug === selected);

  return (
    <div className="relative">
      <select
        value={selected ?? ""}
        onChange={(e) => onSelect(e.target.value)}
        className="appearance-none w-full px-4 py-3 pr-10 rounded-lg bg-card-light text-white font-montserrat font-semibold text-[14px] leading-[21px] border border-secondary-stroke focus:border-primary/60 outline-none cursor-pointer"
      >
        <option value="" disabled>Select cryptocurrency</option>
        {cryptos.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name} ({c.shortName})
          </option>
        ))}
      </select>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-secondary">
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      {current && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
          <Image src={current.iconUrl} alt={current.name} width={20} height={20} />
          <span className="font-montserrat font-semibold text-[14px] text-white">{current.name} ({current.shortName})</span>
        </div>
      )}
    </div>
  );
};

export default CryptoSelect;
