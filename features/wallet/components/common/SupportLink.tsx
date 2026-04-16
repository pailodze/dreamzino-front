"use client";

import { FC } from "react";

const SupportLink: FC = () => (
  <div className="flex justify-center py-3">
    <button type="button" className="flex items-center gap-2 px-4 py-2 rounded-full border border-secondary-stroke font-montserrat font-semibold text-[12.8px] text-secondary">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/><path d="M6 6.5a2 2 0 113.5 1.5c-.5.5-1.5.75-1.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="11.5" r="0.75" fill="currentColor"/></svg>
      Support
    </button>
  </div>
);

export default SupportLink;
