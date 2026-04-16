"use client";

import { FC } from "react";
import type { CardDraft } from "../../types/flow";

interface Props {
  draft: CardDraft;
  onChange: (field: keyof CardDraft, value: string) => void;
}

const inputClass = "w-full px-4 py-3 rounded-lg bg-card-light border border-secondary-stroke text-white font-montserrat text-[14px] placeholder:text-secondary-divider focus:border-primary/60 outline-none";
const labelClass = "font-montserrat font-semibold text-[12.8px] leading-[18px] text-secondary";

const CardForm: FC<Props> = ({ draft, onChange }) => (
  <div className="flex flex-col gap-3">
    <div className="flex flex-col gap-1">
      <label className={labelClass}>Card Number</label>
      <input type="text" inputMode="numeric" maxLength={19} placeholder="0000 0000 0000 0000" value={draft.number} onChange={(e) => onChange("number", e.target.value)} className={inputClass} />
    </div>
    <div className="flex gap-3">
      <div className="flex-1 flex flex-col gap-1">
        <label className={labelClass}>Expiry</label>
        <input type="text" placeholder="MM/YY" maxLength={5} value={draft.expiry} onChange={(e) => onChange("expiry", e.target.value)} className={inputClass} />
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <label className={labelClass}>CVV</label>
        <input type="text" inputMode="numeric" maxLength={4} placeholder="***" value={draft.cvv} onChange={(e) => onChange("cvv", e.target.value)} className={inputClass} />
      </div>
    </div>
    <div className="flex flex-col gap-1">
      <label className={labelClass}>Card Holder</label>
      <input type="text" placeholder="Full name on card" value={draft.holder} onChange={(e) => onChange("holder", e.target.value)} className={inputClass} />
    </div>
  </div>
);

export default CardForm;
