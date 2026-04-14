"use client";

import type { ReactElement } from "react";
import type { CharacterPlaceholderProps } from "../types/cosmic-casino.types";
import { CHARACTER_IMG } from "../constants/cosmic-casino.constants";

export default function CharacterPlaceholder({ size = 120, style = {} }: CharacterPlaceholderProps): ReactElement {
  if (CHARACTER_IMG) {
    return <img src={CHARACTER_IMG} alt="" style={{ width: size, height: size, objectFit: "contain", ...style }} />;
  }
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 120 140" fill="none" style={style}>
      <defs>
        <radialGradient id="charGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd232" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffd232" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd740" />
          <stop offset="100%" stopColor="#ff8f00" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="70" rx="55" ry="65" fill="url(#charGlow)" />
      <ellipse cx="60" cy="95" rx="28" ry="35" fill="url(#bodyGrad)" opacity="0.9" />
      <circle cx="60" cy="45" r="24" fill="url(#bodyGrad)" />
      <ellipse cx="52" cy="42" rx="4" ry="5" fill="#1a0a2e" />
      <ellipse cx="68" cy="42" rx="4" ry="5" fill="#1a0a2e" />
      <ellipse cx="53" cy="40.5" rx="1.5" ry="2" fill="white" />
      <ellipse cx="69" cy="40.5" rx="1.5" ry="2" fill="white" />
      <path d="M50 52 Q60 62 70 52" stroke="#1a0a2e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M32 85 Q20 75 15 65" stroke="url(#bodyGrad)" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M88 85 Q100 75 105 65" stroke="url(#bodyGrad)" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="12" cy="62" r="7" fill="#ffd740" />
      <circle cx="108" cy="62" r="7" fill="#ffd740" />
      <path d="M40 25 L45 12 L52 22 L60 8 L68 22 L75 12 L80 25 Z" fill="#ffd232" stroke="#ffab00" strokeWidth="1" />
      <rect x="40" y="24" width="40" height="6" rx="2" fill="#ffab00" />
      <rect x="40" y="100" width="40" height="5" rx="2" fill="#ffab00" opacity="0.7" />
      <ellipse cx="48" cy="128" rx="12" ry="6" fill="#ff8f00" />
      <ellipse cx="72" cy="128" rx="12" ry="6" fill="#ff8f00" />
    </svg>
  );
}
