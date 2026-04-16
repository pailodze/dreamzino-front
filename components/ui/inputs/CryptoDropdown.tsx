"use client";

import { FC } from "react";
import Image from "next/image";
import Dropdown from "./Dropdown";
import type { ICrypto } from "@/features/wallet/types/crypto";

interface Props {
  cryptos: ICrypto[];
  selected: string | null;
  onSelect: (slug: string) => void;
  label?: string;
}

const CryptoDropdown: FC<Props> = ({ cryptos, selected, onSelect, label = "Crypto" }) => {
  const current = cryptos.find((c) => c.slug === selected) ?? null;

  return (
    <Dropdown<ICrypto>
      label={label}
      items={cryptos}
      value={current}
      onChange={(c) => onSelect(c.slug)}
      getKey={(c) => c.slug}
      renderItem={(c) => (
        <>
          <Image src={c.iconUrl} alt={c.name} width={14} height={14} className="shrink-0" />
          <span className="truncate">
            {c.name} ({c.shortName})
          </span>
        </>
      )}
    />
  );
};

export default CryptoDropdown;
