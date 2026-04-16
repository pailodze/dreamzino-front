"use client";

import { FC } from "react";
import type { INetwork } from "../../types/crypto";

interface Props {
  networks: INetwork[];
  selected: string | null;
  onSelect: (id: string) => void;
}

const NetworkSelect: FC<Props> = ({ networks, selected, onSelect }) => (
  <div className="relative">
    <select
      value={selected ?? ""}
      onChange={(e) => onSelect(e.target.value)}
      className="appearance-none w-full px-4 py-3 pr-10 rounded-lg bg-card-light text-white font-montserrat font-semibold text-[14px] leading-[21px] border border-secondary-stroke focus:border-primary/60 outline-none cursor-pointer"
    >
      <option value="" disabled>Network</option>
      {networks.map((n) => (
        <option key={n.id} value={n.id}>{n.name}</option>
      ))}
    </select>
    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-secondary">
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  </div>
);

export default NetworkSelect;
