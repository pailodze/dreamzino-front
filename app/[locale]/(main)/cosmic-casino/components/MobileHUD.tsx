"use client";

import type { ReactElement } from "react";
import type { Level, Bonuses } from "../types/cosmic-casino.types";

interface Props {
  freeSpins: number;
  bonuses: Bonuses;
  levels: Level[];
}

export default function MobileHUD({ freeSpins, bonuses, levels }: Props): ReactElement {
  const sorted = [...levels].sort((a: Level, b: Level) => a.id - b.id);
  return (
    <div className="mobileOnly" style={{
      position: "absolute", top: 0, left: 0, right: 0,
      zIndex: 30, animation: "slideDown 0.5s ease-out",
      background: "linear-gradient(to bottom, rgba(1,0,14,0.98) 0%, rgba(1,0,14,0.85) 50%, rgba(1,0,14,0.6) 75%, rgba(1,0,14,0.2) 90%, transparent 100%)",
      backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
      padding: "12px 16px 16px",
      flexDirection: "column",
    }}>
      <div style={{ padding: "10px 22px 0" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {sorted.map((lv: Level, i: number) => {
            const done = lv.complete;
            const active = lv.unlocked && !done;
            const prevDone = i > 0 && sorted[i-1].complete;
            const labelAbove = i % 2 === 1;
            const isFirst = i === 0;
            const isLast = i === sorted.length - 1;
            const label = (
              <div style={{
                fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 800,
                color: done ? "#00e676" : active ? "#fff" : "rgba(255,255,255,0.2)",
                whiteSpace: "nowrap",
                textAlign: isFirst ? "left" : isLast ? "right" : "center",
                justifyContent: isFirst ? "flex-start" : isLast ? "flex-end" : "center",
                textShadow: done ? "0 0 6px rgba(0,230,118,0.5)" : "none",
                height: 22, display: "flex", alignItems: "center",
              }}>{done ? "Completed" : lv.rewardShort}</div>
            );
            return (
              <div key={lv.id} style={{ display: "contents" }}>
                {i > 0 && (
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "stretch", minWidth: 4 }}>
                    <div style={{ height: 22 }} />
                    <div style={{ display: "flex", alignItems: "center", height: 34 }}>
                      <div style={{
                        flex: 1, height: 3, borderRadius: 2,
                        background: prevDone ? "#00e676" : "rgba(255,255,255,0.06)",
                        boxShadow: prevDone ? "0 0 8px rgba(0,230,118,0.5)" : "none",
                      }} />
                    </div>
                    <div style={{ height: 22 }} />
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, width: 34 }}>
                  {labelAbove ? label : <div style={{ height: 22 }} />}
                  <div style={{
                    width: 34, height: 34, borderRadius: 10, position: "relative",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: done
                      ? "linear-gradient(145deg, #00e676, #00c853)"
                      : active
                        ? `linear-gradient(145deg, rgba(${lv.r},${lv.g},${lv.b},0.3), rgba(${lv.r},${lv.g},${lv.b},0.12))`
                        : "rgba(255,255,255,0.03)",
                    border: done ? "2px solid #00e676" : active ? `2px solid ${lv.accent}` : "1.5px solid rgba(255,255,255,0.08)",
                    boxShadow: done
                      ? "0 0 14px rgba(0,230,118,0.5), inset 0 1px 0 rgba(255,255,255,0.2)"
                      : active ? `0 0 10px rgba(${lv.r},${lv.g},${lv.b},0.25)` : "none",
                  }}>
                    {done ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13L9.5 17.5L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <span style={{
                        fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900,
                        color: active ? "#fff" : "rgba(255,255,255,0.12)",
                        textShadow: active ? `0 0 8px rgba(${lv.r},${lv.g},${lv.b},0.7)` : "none",
                      }}>{lv.id}</span>
                    )}
                    {active && <div style={{
                      position: "absolute", inset: -4, borderRadius: 14,
                      border: `2px solid ${lv.accent}`, opacity: 0.4,
                      animation: "pulseRing 2s ease-in-out infinite",
                    }} />}
                  </div>
                  {!labelAbove ? label : <div style={{ height: 22 }} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
