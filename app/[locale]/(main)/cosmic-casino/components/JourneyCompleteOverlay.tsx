"use client";

import type { ReactElement } from "react";
import type { Level, Bonuses } from "../types/cosmic-casino.types";
import ConfettiCanvas from "./ConfettiCanvas";

interface Props {
  freeSpins: number;
  bonuses: Bonuses;
  levels: Level[];
  onClose: () => void;
}

export default function JourneyCompleteOverlay({ levels, onClose }: Props): ReactElement {
  const timelineSteps = levels.filter((l: Level) => l.id >= 1 && l.id <= 5).sort((a, b) => a.id - b.id);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,10,0.92)", backdropFilter: "blur(20px)",
      animation: "fadeIn 0.5s ease-out",
    }}>
      <ConfettiCanvas />
      <div style={{
        width: "min(92vw, 400px)", borderRadius: 28, overflow: "hidden",
        background: "linear-gradient(165deg, #0d0620 0%, #0a0a1a 50%, #0d0620 100%)",
        border: "2px solid rgba(0,230,118,0.3)",
        boxShadow: "0 0 80px rgba(0,230,118,0.15), 0 30px 80px rgba(0,0,0,0.5)",
        animation: "modalPop 0.5s ease-out",
        position: "relative", zIndex: 701,
      }}>
        {/* Top accent line */}
        <div style={{ height: 3, background: "linear-gradient(90deg, transparent 5%, #00e676 30%, #ffd232 50%, #00e676 70%, transparent 95%)" }} />

        <div style={{ padding: "30px 24px", textAlign: "center" }}>
          {/* Trophy icon */}
          <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>
            <svg width="56" height="56" viewBox="0 0 40 40" fill="none">
              <path d="M12 8 L28 8 L26 20 Q20 26 14 20 Z" stroke="#ffd232" strokeWidth="2.5" fill="rgba(255,210,50,0.15)" />
              <path d="M12 10 Q6 10 6 16 Q6 20 12 18" stroke="#ffd232" strokeWidth="2" fill="none" />
              <path d="M28 10 Q34 10 34 16 Q34 20 28 18" stroke="#ffd232" strokeWidth="2" fill="none" />
              <line x1="20" y1="24" x2="20" y2="30" stroke="#ffd232" strokeWidth="2" />
              <line x1="14" y1="30" x2="26" y2="30" stroke="#ffd232" strokeWidth="2.5" />
            </svg>
          </div>

          {/* Title */}
          <div style={{
            fontFamily: "'Orbitron',sans-serif", fontSize: 24, fontWeight: 900,
            background: "linear-gradient(135deg,#ffd740,#00e676,#ffd740)",
            backgroundSize: "300% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite", marginBottom: 6,
          }}>JOURNEY COMPLETE!</div>

          {/* Subtitle */}
          <div style={{
            fontFamily: "'Exo 2',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.2em", marginBottom: 24,
          }}>ALL MISSIONS CLEARED</div>

          {/* Timeline */}
          <div style={{ position: "relative", paddingLeft: 34, margin: "0 0 20px", textAlign: "left" }}>
            {/* Green progress line (full) */}
            <div style={{
              position: "absolute", left: 10, top: 14, bottom: 18, width: 2,
              background: "linear-gradient(180deg, #00e676, rgba(0,230,118,0.3))",
              borderRadius: 1, transformOrigin: "top", animation: "tlLineGrow 0.8s ease-out forwards",
            }} />

            {timelineSteps.map((step, idx) => (
              <div key={step.id} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "8px 0", position: "relative",
                animation: `tlSlideIn 0.4s ease-out ${0.2 + idx * 0.1}s both`,
              }}>
                {/* Dot with checkmark */}
                <div style={{
                  position: "absolute", left: -31, top: "50%", transform: "translateY(-50%)",
                  width: 16, height: 16, borderRadius: "50%",
                  background: "#00e676", border: "2px solid rgba(0,230,118,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 0 10px rgba(0,230,118,0.4)",
                }}>
                  <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {/* Name */}
                <div>
                  <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 16, fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>
                    {step.name}
                    <span style={{ fontSize: 11, color: "rgba(0,230,118,0.5)", marginLeft: 6 }}>done</span>
                  </div>
                </div>
                {/* Reward */}
                <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 15, fontWeight: 600, color: "rgba(0,230,118,0.7)" }}>
                  {step.rewardShort}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button onClick={onClose} style={{
            width: "100%", padding: 16, borderRadius: 16, border: "none", cursor: "pointer",
            fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.1em",
            color: "rgba(0,0,0,0.85)",
            background: "linear-gradient(135deg, #ffd740, #ffab00)",
            boxShadow: "0 8px 30px rgba(255,210,50,0.3), 0 2px 0 rgba(255,255,255,0.2) inset",
            position: "relative", overflow: "hidden",
          }}>
            COMPLETE JOURNEY
            <div style={{
              position: "absolute", top: 0, width: "40%", height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
              animation: "ctaShine 2.5s ease-in-out infinite",
              pointerEvents: "none",
            }} />
          </button>
        </div>
      </div>
    </div>
  );
}
