"use client";

import type { ReactElement } from "react";
import type { RewardPop } from "../types/cosmic-casino.types";

interface Props {
  rewardPop: RewardPop;
}

export default function RewardPopOverlay({ rewardPop }: Props): ReactElement {
  return (
    <div style={{ position: "fixed", left: 0, right: 0, top: 0, bottom: 0, zIndex: 200, pointerEvents: "none" }}>
      <div style={{
        position: "absolute",
        left: rewardPop.x, top: rewardPop.y,
        transform: "translate(-50%, -50%)",
        fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 900,
        color: "#00e676",
        textShadow: "0 0 20px rgba(0,230,118,0.8), 0 0 40px rgba(0,230,118,0.4), 0 2px 4px rgba(0,0,0,0.8)",
        animation: "rewardFloat 2s ease-out forwards",
        whiteSpace: "nowrap",
      }}>{rewardPop.text}</div>
    </div>
  );
}
