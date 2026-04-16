"use client";

import { FC } from "react";
import Dropdown from "./Dropdown";
import type { INetwork } from "@/features/wallet/types/crypto";

interface Props {
  networks: INetwork[];
  selected: string | null;
  onSelect: (id: string) => void;
  label?: string;
}

const NetworkDropdown: FC<Props> = ({ networks, selected, onSelect, label = "Network" }) => {
  const current = networks.find((n) => n.id === selected) ?? null;

  return (
    <Dropdown<INetwork>
      label={label}
      items={networks}
      value={current}
      onChange={(n) => onSelect(n.id)}
      getKey={(n) => n.id}
      renderItem={(n) => <span className="truncate">{n.name}</span>}
    />
  );
};

export default NetworkDropdown;
