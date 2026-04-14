"use client";

import type { ReactNode, ReactElement, MouseEvent } from "react";

interface Props {
  children: ReactNode;
  onClose?: () => void;
  accentColor?: string;
  bgGradientMid?: string;
  maxWidth?: string;
  zIndex?: number;
  borderWidth?: number;
}

export default function ModalWrapper({ children, onClose, accentColor = "#ffd232", bgGradientMid = "#0d0620", maxWidth = "380px", zIndex = 550, borderWidth = 1 }: Props): ReactElement {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,10,0.85)", backdropFilter: "blur(12px)", animation: "fadeIn 0.3s ease-out" }} onClick={onClose}>
      <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
        width: `min(92vw, ${maxWidth})`, borderRadius: 24, overflow: "hidden",
        background: `linear-gradient(165deg, #0a0a1a 0%, ${bgGradientMid} 50%, #0a0a1a 100%)`,
        border: `${borderWidth}px solid ${accentColor}26`,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${accentColor}0d`,
        animation: "modalPop 0.4s ease-out",
      }}>
        <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accentColor} 50%, transparent 90%)` }} />
        {children}
      </div>
    </div>
  );
}
