"use client";

import type { ReactElement } from "react";
import type { IconType } from "../types/cosmic-casino.types";

interface Props {
  icon: IconType;
  color: string;
  size?: number;
}

export default function CosmicIcon({ icon, color, size = 40 }: Props): ReactElement {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      {icon === "wheel" && <>
        <circle cx="20" cy="20" r="16" stroke={color} strokeWidth="3" fill="none" />
        <circle cx="20" cy="20" r="4" fill={color} />
        {[0,45,90,135,180,225,270,315].map((a: number) => <line key={a} x1="20" y1="20" x2={20+Math.cos(a*Math.PI/180)*14} y2={20+Math.sin(a*Math.PI/180)*14} stroke={color} strokeWidth="1.5" />)}
      </>}
      {icon === "kyc" && <>
        <rect x="8" y="6" width="24" height="28" rx="3" stroke={color} strokeWidth="2.5" fill="none" />
        <circle cx="20" cy="17" r="5" stroke={color} strokeWidth="2" fill="none" />
        <path d="M12 30 Q20 24 28 30" stroke={color} strokeWidth="2" fill="none" />
      </>}
      {icon === "email" && <>
        <rect x="5" y="10" width="30" height="20" rx="3" stroke={color} strokeWidth="2.5" fill="none" />
        <path d="M5 12 L20 23 L35 12" stroke={color} strokeWidth="2.5" fill="none" />
      </>}
      {icon === "phone" && <>
        <rect x="12" y="4" width="16" height="32" rx="4" stroke={color} strokeWidth="2.5" fill="none" />
        <line x1="17" y1="30" x2="23" y2="30" stroke={color} strokeWidth="2" />
        <circle cx="20" cy="30" r="1.5" fill={color} />
      </>}
      {icon === "telegram" && <>
        <path d="M5 20 L35 8 L28 34 L19 23 Z" stroke={color} strokeWidth="2" fill="none" />
        <line x1="35" y1="8" x2="19" y2="23" stroke={color} strokeWidth="2" />
      </>}
      {icon === "deposit" && <>
        <polygon points="20,4 26,16 38,16 28,24 32,36 20,28 8,36 12,24 2,16 14,16" stroke={color} strokeWidth="2" fill="none" />
      </>}
      {icon === "crown" && <>
        <path d="M6 30 L6 16 L14 24 L20 10 L26 24 L34 16 L34 30 Z" stroke={color} strokeWidth="2.5" fill={`${color}33`} />
        <line x1="6" y1="30" x2="34" y2="30" stroke={color} strokeWidth="2.5" />
      </>}
      {icon === "wallet" && <>
        <rect x="6" y="10" width="28" height="20" rx="3" stroke={color} strokeWidth="2.5" fill="none" />
        <path d="M6 16 L34 16" stroke={color} strokeWidth="2" />
        <circle cx="28" cy="22" r="2.5" fill={color} />
      </>}
      {icon === "play" && <>
        <circle cx="20" cy="20" r="15" stroke={color} strokeWidth="2.5" fill="none" />
        <polygon points="16,12 30,20 16,28" fill={color} />
      </>}
      {icon === "refer" && <>
        <circle cx="15" cy="14" r="6" stroke={color} strokeWidth="2" fill="none" />
        <circle cx="28" cy="14" r="4" stroke={color} strokeWidth="2" fill="none" />
        <path d="M5 32 Q15 22 25 32" stroke={color} strokeWidth="2" fill="none" />
        <path d="M22 30 Q28 24 34 30" stroke={color} strokeWidth="2" fill="none" />
      </>}
      {icon === "trophy" && <>
        <path d="M12 8 L28 8 L26 20 Q20 26 14 20 Z" stroke={color} strokeWidth="2.5" fill="none" />
        <path d="M12 10 Q6 10 6 16 Q6 20 12 18" stroke={color} strokeWidth="2" fill="none" />
        <path d="M28 10 Q34 10 34 16 Q34 20 28 18" stroke={color} strokeWidth="2" fill="none" />
        <line x1="20" y1="24" x2="20" y2="30" stroke={color} strokeWidth="2" />
        <line x1="14" y1="30" x2="26" y2="30" stroke={color} strokeWidth="2.5" />
      </>}
    </svg>
  );
}
