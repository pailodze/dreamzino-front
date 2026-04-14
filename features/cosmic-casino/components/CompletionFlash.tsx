"use client";

import type { ReactElement } from "react";

export default function CompletionFlash(): ReactElement {
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 150, pointerEvents: "none",
      background: "rgba(255,255,255,0.15)",
      animation: "completionFlash 0.4s ease-out forwards",
    }} />
  );
}
