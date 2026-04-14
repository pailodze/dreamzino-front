"use client";

import type { ReactElement, MouseEvent } from "react";
import ModalWrapper from "./ModalWrapper";

interface Props {
  telegramCode: string;
  onDone: () => void;
  onClose: () => void;
}

export default function TelegramModal({ telegramCode, onDone, onClose }: Props): ReactElement {
  return (
    <ModalWrapper onClose={onClose} accentColor="#00b4ff" bgGradientMid="#061520">
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📱</div>
        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 18, fontWeight: 900, color: "#fff", marginBottom: 20 }}>TELEGRAM VERIFY</div>
        <div style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 12, textAlign: "left", background: "rgba(0,180,255,0.05)", border: "1px solid rgba(0,180,255,0.1)" }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 6 }}>STEP 1 — COPY YOUR CODE</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ flex: 1, padding: "10px 14px", borderRadius: 10, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(0,180,255,0.15)", fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 800, color: "#00b4ff", letterSpacing: "0.08em" }}>{telegramCode}</div>
            <button onClick={(e: MouseEvent<HTMLButtonElement>) => { navigator.clipboard.writeText(telegramCode); (e.target as HTMLButtonElement).textContent = "COPIED!"; setTimeout(() => { if (e.target) (e.target as HTMLButtonElement).textContent = "COPY"; }, 1500); }} style={{ padding: "10px 16px", borderRadius: 10, border: "1px solid rgba(0,180,255,0.3)", background: "rgba(0,180,255,0.1)", cursor: "pointer", fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "#00b4ff" }}>COPY</button>
          </div>
        </div>
        <div style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 12, textAlign: "left", background: "rgba(0,180,255,0.03)", border: "1px solid rgba(0,180,255,0.06)" }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 6 }}>STEP 2 — OPEN TELEGRAM BOT</div>
          <button onClick={() => window.open("https://t.me/MYBCGameBot", "_blank")} style={{ width: "100%", padding: "12px", borderRadius: 10, border: "1px solid rgba(0,180,255,0.2)", background: "rgba(0,180,255,0.08)", cursor: "pointer", fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 800, color: "#00b4ff", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <span>OPEN @MYBCGameBot</span>
            <span style={{ fontSize: 14 }}>→</span>
          </button>
        </div>
        <div style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 20, textAlign: "left", background: "rgba(0,180,255,0.03)", border: "1px solid rgba(0,180,255,0.06)" }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>STEP 3 — SEND THE CODE TO THE BOT</div>
        </div>
        <div style={{ padding: "10px", borderRadius: 12, marginBottom: 16, background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <span style={{ fontSize: 16 }}>🎁</span>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: +$20 BONUS</span>
        </div>
        <button onClick={onDone} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer", fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em", color: "#fff", background: "linear-gradient(135deg, #0088cc, #00b4ff)", boxShadow: "0 8px 30px rgba(0,180,255,0.25), 0 2px 0 rgba(255,255,255,0.1) inset" }}>I'VE SENT THE CODE</button>
        <button onClick={onClose} style={{ width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none", cursor: "pointer", background: "transparent", fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.2)" }}>Close</button>
      </div>
    </ModalWrapper>
  );
}
