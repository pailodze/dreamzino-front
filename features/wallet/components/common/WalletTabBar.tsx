"use client";

import { FC } from "react";
import clsx from "clsx";
import type { WalletTab } from "../../types/flow";

interface Props {
  activeTab: WalletTab;
  onTabChange: (tab: WalletTab) => void;
}

const TABS: { key: WalletTab; label: string }[] = [
  { key: "deposit", label: "Deposit" },
  { key: "withdraw", label: "Withdrawal" },
];

const WalletTabBar: FC<Props> = ({ activeTab, onTabChange }) => (
  <div className="flex mx-3 rounded-full bg-card-mid gap-1">
    {TABS.map((tab) => (
      <button
        key={tab.key}
        type="button"
        onClick={() => onTabChange(tab.key)}
        className={clsx(
          "flex-1 h-[37px] flex items-center justify-center rounded-full font-montserrat font-semibold text-[14px] leading-[21px] transition-colors",
          activeTab === tab.key ? "bg-card-light text-white" : "text-text-secondary",
        )}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default WalletTabBar;
