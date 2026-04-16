"use client";

import { FC } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { addToast } from "@heroui/toast";

interface Props {
  address: string;
  tag?: string;
}

const AddressDisplay: FC<Props> = ({ address, tag }) => {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
      .then(() => addToast({ title: `${label} copied!`, color: "success" }))
      .catch(() => addToast({ title: `Failed to copy ${label.toLowerCase()}`, color: "danger" }));
  };

  return (
    <div className="flex flex-col gap-4 items-center p-4 rounded-xl bg-card-mid">
      <div className="p-3 rounded-xl bg-white">
        <QRCodeCanvas value={address} size={160} level="M" />
      </div>
      <div className="flex flex-col gap-2 w-full">
        <span className="font-montserrat font-semibold text-[12.8px] leading-[18px] text-secondary">Wallet Address</span>
        <button
          type="button"
          onClick={() => copyToClipboard(address, "Address")}
          className="flex items-center gap-2 w-full px-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-left"
        >
          <span className="flex-1 font-montserrat text-[14px] text-white break-all">{address}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-secondary">
            <rect x="5" y="5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M11 5V3.5C11 2.67 10.33 2 9.5 2H3.5C2.67 2 2 2.67 2 3.5V9.5C2 10.33 2.67 11 3.5 11H5" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </button>
      </div>
      {tag && (
        <div className="flex flex-col gap-2 w-full">
          <span className="font-montserrat font-semibold text-[12.8px] leading-[18px] text-secondary">Destination Tag</span>
          <button
            type="button"
            onClick={() => copyToClipboard(tag, "Tag")}
            className="flex items-center gap-2 w-full px-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-left"
          >
            <span className="flex-1 font-montserrat text-[14px] text-white">{tag}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-secondary">
              <rect x="5" y="5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M11 5V3.5C11 2.67 10.33 2 9.5 2H3.5C2.67 2 2 2.67 2 3.5V9.5C2 10.33 2.67 11 3.5 11H5" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default AddressDisplay;
