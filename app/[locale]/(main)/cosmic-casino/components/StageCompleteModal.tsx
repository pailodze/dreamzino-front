"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import type { Level, StageCompleteModalProps } from "../types/cosmic-casino.types";

export default function StageCompleteModal({ levelId, levels, freespinGameSlug, freespinsUsed, onClose }: StageCompleteModalProps): ReactElement {
  const currentLevel = levels.find((l: Level) => l.id === levelId);
  const subtitle = "Stage Complete!";
  const prize = currentLevel?.reward ?? "Reward Claimed";

  // Show only step islands (exclude final "Next Journey" island — highest id)
  const maxId = Math.max(...levels.map(l => l.id));
  const timelineSteps = levels.filter((l: Level) => l.id < maxId).sort((a, b) => a.id - b.id);
  const completedIds = timelineSteps.filter(s => s.id <= levelId).map(s => s.id);
  const nextStep = timelineSteps.find(s => s.id > levelId) ?? null;

  const completedCount = completedIds.length;
  const greenLineH = completedCount <= 0 ? 0 : completedCount * 40;

  const isLastStage = levelId === Math.max(...timelineSteps.map(s => s.id));
  const nextIsDeposit = nextStep?.icon === "deposit";
  const primaryCta = isLastStage ? "UNLOCK NEXT LEVEL" : nextIsDeposit ? "CONTINUE TO MEGA SPIN" : "CONTINUE JOURNEY";

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 600, background: "rgba(1,0,8,0.92)", backdropFilter: "blur(30px)", animation: "fadeIn 0.2s ease",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        position: "relative",
        width: "min(92vw, 380px)", maxHeight: "92vh", overflow: "hidden auto", borderRadius: 24,
        background: "linear-gradient(170deg, rgba(28,22,52,0.98), rgba(8,4,20,0.99))",
        boxShadow: "0 0 0 1px rgba(0,230,118,0.1), 0 0 120px rgba(0,230,118,0.08), 0 50px 100px rgba(0,0,0,0.5)",
        animation: "modalPop 0.4s cubic-bezier(0.22,1,0.36,1)",
      }}>
        <div style={{ height: 2, background: "linear-gradient(90deg, transparent 10%, rgba(0,230,118,0.5) 50%, transparent 90%)" }} />

        {/* Header */}
        <div style={{ textAlign: "center", padding: "22px 20px 0" }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 6 }}>
            {subtitle}
          </div>
          <div style={{
            fontFamily: "'Orbitron',sans-serif", fontSize: 22, fontWeight: 900, letterSpacing: "0.04em",
            color: "#ffffff", lineHeight: 1.2,
          }}>Stage {levelId} Complete</div>
        </div>

        {/* Prize hero */}
        <div style={{ padding: "0 20px" }}>
          <div style={{
            textAlign: "center", margin: "18px 0 10px", padding: "16px 20px",
            borderRadius: 14, background: "rgba(0,230,118,0.06)", border: "1px solid rgba(0,230,118,0.15)",
          }}>
            <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 900, color: "#00e676", lineHeight: 1.2 }}>
              {prize}
            </div>
          </div>

          {/* Timeline */}
          <div style={{ position: "relative", paddingLeft: 34, margin: "16px 0" }}>
            {/* Vertical dim line */}
            <div style={{ position: "absolute", left: 10, top: 14, bottom: 18, width: 2, background: "rgba(255,255,255,0.06)", borderRadius: 1, transformOrigin: "top", animation: "tlLineGrow 0.8s ease-out forwards" }} />
            {/* Green segment for completed steps */}
            {greenLineH > 0 && <div style={{ position: "absolute", left: 10, top: 14, height: greenLineH, width: 2, background: "linear-gradient(180deg, #00e676, rgba(0,230,118,0.3))", borderRadius: 1, transformOrigin: "top", animation: "tlLineGrow 0.5s ease-out 0.3s both" }} />}

            {timelineSteps.map((step, idx) => {
              const isDone = completedIds.includes(step.id);
              const isNext = nextStep !== null && step.id === nextStep.id;
              const isFuture = !isDone && !isNext;
              return (
                <div key={step.id} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", position: "relative",
                  animation: `tlSlideIn 0.4s ease-out ${0.2 + idx * 0.1}s both`,
                }}>
                  {/* Dot */}
                  <div style={{
                    position: "absolute", left: isDone || isNext ? -31 : -28, top: "50%", transform: "translateY(-50%)",
                    width: isDone || isNext ? 16 : 10, height: isDone || isNext ? 16 : 10, borderRadius: "50%",
                    background: isDone ? "#00e676" : isNext ? "#ffd232" : "rgba(255,255,255,0.1)",
                    border: isDone ? "2px solid rgba(0,230,118,0.3)" : isNext ? "2px solid rgba(255,210,50,0.3)" : "none",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: isDone ? "0 0 10px rgba(0,230,118,0.4)" : isNext ? "0 0 10px rgba(255,210,50,0.5), 0 0 20px rgba(255,210,50,0.15)" : "none",
                    animation: isNext ? "tlBeepGold 1.5s ease-in-out infinite" : "none",
                  }}>
                    {isDone && <svg width="9" height="9" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                  {/* Name */}
                  <div>
                    <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 16, fontWeight: isDone || isNext ? 600 : 400, color: isDone ? "rgba(255,255,255,0.9)" : isNext ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)" }}>
                      {step.name}
                    </div>
                  </div>
                  {/* Reward */}
                  <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 15, fontWeight: 600, color: isDone ? "rgba(0,230,118,0.7)" : isNext ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)" }}>{step.rewardShort}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: "16px 20px 18px", display: "flex", gap: 10 }}>
          {freespinGameSlug && (
            freespinsUsed ? (
              <div className="flex justify-center items-center" style={{
                flex: 1, padding: 15, borderRadius: 14, border: "none",
                fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.1em",
                cursor: "not-allowed", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.3)",
                textAlign: "center", opacity: 0.6,
              }}>
                USED
              </div>
            ) : (
              <Link href={`/game/${freespinGameSlug}`} className="flex justify-center items-center" style={{
                flex: 1, padding: 15, borderRadius: 14, border: "none",
                fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.1em",
                cursor: "pointer", background: "linear-gradient(135deg,#00e676,#00c853)", color: "rgba(0,0,0,0.85)",
                boxShadow: "0 6px 24px rgba(0,230,118,0.25), 0 2px 0 rgba(255,255,255,0.2) inset",
                position: "relative", overflow: "hidden", textAlign: "center", textDecoration: "none",
              }}>
                PLAY
                <div style={{
                  position: "absolute", top: 0, width: "40%", height: "100%",
                  background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                  animation: "ctaShine 2.5s ease-in-out infinite",
                  pointerEvents: "none",
                }} />
              </Link>
            )
          )}
          <button onClick={onClose} style={{
            flex: 1, padding: 15, borderRadius: 14, border: "none",
            fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.1em",
            cursor: "pointer", background: "linear-gradient(135deg,#ffd232,#ffab00)", color: "rgba(0,0,0,0.85)",
            boxShadow: "0 6px 24px rgba(255,210,50,0.25), 0 2px 0 rgba(255,255,255,0.2) inset",
            position: "relative", overflow: "hidden",
          }}>
            {primaryCta}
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
