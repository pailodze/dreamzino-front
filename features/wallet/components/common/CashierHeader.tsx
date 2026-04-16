"use client";

import { FC, ReactNode } from "react";
import CloseIcon from "@/components/ui/icons/CloseIcon";

interface Props {
  title: string;
  onBack?: () => void;
  onClose: () => void;
  rightContent?: ReactNode;
}

const CashierHeader: FC<Props> = ({ title, onBack, onClose, rightContent }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      {onBack && (
        <button type="button" onClick={onBack} aria-label="Go back" className="w-[30px] h-[30px] flex items-center justify-center text-secondary">
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
            <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      <h2 className="font-alexandria font-semibold text-[18px] leading-[27px] text-white">{title}</h2>
    </div>
    <div className="flex items-center gap-3">
      {rightContent}
      <button type="button" onClick={onClose} aria-label="Close cashier" className="w-[30px] h-[30px] flex items-center justify-center">
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
          <rect width="30" height="30" rx="15" fill="white" fillOpacity="0.05" />
          <path d="M11 11L19 19M19 11L11 19" stroke="#C6D0FF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  </div>
);

export default CashierHeader;
