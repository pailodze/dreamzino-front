"use client";

import type { ReactElement } from "react";
import type { Bonuses } from "../types/cosmic-casino.types";
import ModalWrapper from "./ModalWrapper";

interface Props {
  freeSpins: number;
  bonuses: Bonuses;
  onComplete: () => void;
  onClose: () => void;
}

export default function FinalCeremonyModal({ freeSpins, bonuses, onComplete, onClose }: Props): ReactElement {
  return (
    <ModalWrapper onClose={onClose} accentColor="#ffd232" bgGradientMid="#1a0d08" maxWidth="400px" borderWidth={2}>
      <div style={{ height: 1, marginTop: -2, background: "linear-gradient(90deg, transparent 5%, #ffd232 30%, #00e676 50%, #ffd232 70%, transparent 95%)" }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 12, animation: "dotPulse 1.5s ease-in-out infinite" }}>👑</div>
        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 22, fontWeight: 900, background: "linear-gradient(135deg,#ffd740,#ffa028,#ffd740)", backgroundSize: "300% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "shimmer 3s linear infinite", marginBottom: 8 }}>FINAL STEP</div>
        <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 24, lineHeight: 1.6 }}>You've completed all challenges! Claim your final reward and unlock the next world.</div>
        <div style={{ padding: "16px", borderRadius: 16, marginBottom: 20, background: "rgba(255,210,50,0.04)", border: "1px solid rgba(255,210,50,0.12)" }}>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 10 }}>YOUR JOURNEY SO FAR</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
            {freeSpins > 0 && <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(120,200,255,0.08)", border: "1px solid rgba(120,200,255,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#78c8ff" }}>{freeSpins} FS</span>}
            {bonuses.depositBonus && <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255,210,50,0.08)", border: "1px solid rgba(255,210,50,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#ffd232" }}>{bonuses.depositBonus} DEP</span>}
            {bonuses.cashback && <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255,50,120,0.08)", border: "1px solid rgba(255,50,120,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#ff3278" }}>{bonuses.cashback} CB</span>}
            {bonuses.telegramBonus && <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(0,180,255,0.08)", border: "1px solid rgba(0,180,255,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#00b4ff" }}>{bonuses.telegramBonus}</span>}
            {bonuses.megaSpinPrize && <span style={{ padding: "4px 10px", borderRadius: 8, background: "rgba(255,160,40,0.08)", border: "1px solid rgba(255,160,40,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#ffa028" }}>{bonuses.megaSpinPrize}</span>}
          </div>
        </div>
        <div style={{ padding: "14px", borderRadius: 14, marginBottom: 20, background: "linear-gradient(135deg, rgba(0,230,118,0.08), rgba(255,210,50,0.04))", border: "1.5px solid rgba(0,230,118,0.2)" }}>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 900, color: "#00e676", textShadow: "0 0 16px rgba(0,230,118,0.4)" }}>$500</div>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800, color: "rgba(0,230,118,0.6)", letterSpacing: "0.2em", marginTop: 4 }}>GUARANTEED CASH PRIZE AWAITS</div>
        </div>
        <button onClick={onComplete} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer", fontFamily: "'Orbitron',sans-serif", fontSize: 15, fontWeight: 900, letterSpacing: "0.1em", color: "rgba(0,0,0,0.85)", background: "linear-gradient(135deg, #ffd740, #ffab00)", boxShadow: "0 8px 30px rgba(255,210,50,0.3), 0 2px 0 rgba(255,255,255,0.2) inset" }}>COMPLETE JOURNEY</button>
        <button onClick={onClose} style={{ width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none", cursor: "pointer", background: "transparent", fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.2)" }}>Not yet</button>
      </div>
    </ModalWrapper>
  );
}
