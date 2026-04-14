"use client";

import type { ReactElement } from "react";
import type { Level } from "../types/cosmic-casino.types";

interface Props {
  sortedLevels: Level[];
  levels: Level[];
  freeSpins: number;
  countdownStr: string;
  isSpring?: boolean;
}

export default function DesktopHUD({ sortedLevels, levels, freeSpins, countdownStr, isSpring }: Props): ReactElement {
  return (
    <div className="desktopOnly" style={{
      position: "absolute", top: 0, left: 0, right: 0, zIndex: 20,
      padding: "14px 28px", animation: "slideDown 0.5s ease-out",
      background: isSpring
        ? "linear-gradient(to bottom, rgba(60,20,90,0.95) 0%, rgba(120,50,160,0.6) 30%, rgba(200,100,220,0.2) 60%, transparent 100%)"
        : "linear-gradient(to bottom, rgba(1,0,14,0.97) 0%, rgba(1,0,14,0.8) 50%, rgba(1,0,14,0.4) 80%, transparent 100%)",
      alignItems: "center", justifyContent: "center", gap: 24,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
        {sortedLevels.map((lv: Level, i: number) => {
          const done = lv.complete;
          const active = lv.unlocked && !done;
          return (
            <div key={lv.id} style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
              {i > 0 && <div style={{ width: 24, height: 2, borderRadius: 1, marginTop: 15, background: levels.find((l: Level) => l.id === lv.id - 1)?.complete ? "#00e676" : "rgba(255,255,255,0.06)" }} />}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 32 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                  background: done ? "linear-gradient(135deg,#00e676,#00c853)" : active ? `rgba(${lv.r},${lv.g},${lv.b},0.15)` : "rgba(255,255,255,0.03)",
                  border: done ? "none" : active ? `1.5px solid ${lv.accent}` : "1px solid rgba(255,255,255,0.06)",
                  boxShadow: done ? "0 0 12px rgba(0,230,118,0.3)" : active ? `0 0 8px rgba(${lv.r},${lv.g},${lv.b},0.2)` : "none",
                }}>
                  {done ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13L9.5 17.5L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  ) : (
                    <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 900, color: active ? "#fff" : "rgba(255,255,255,0.12)" }}>{lv.id}</span>
                  )}
                </div>
                <span style={{
                  fontFamily: "'Exo 2',sans-serif", fontSize: 8, fontWeight: 700,
                  color: done ? "rgba(0,230,118,0.5)" : active ? `rgba(${lv.r},${lv.g},${lv.b},0.6)` : "rgba(255,255,255,0.1)",
                  whiteSpace: "nowrap",
                }}>{done ? "Completed" : lv.rewardShort}</span>
              </div>
            </div>
          );
        })}
      </div>
      {/*<div style={{*/}
      {/*  display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 20,*/}
      {/*  background: "rgba(255,215,64,0.06)", border: "1px solid rgba(255,215,64,0.12)",*/}
      {/*}}>*/}
      {/*  <div style={{*/}
      {/*    width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",*/}
      {/*    background: "linear-gradient(135deg,#ffd740,#ffab00)", fontSize: 8, fontWeight: 900, color: "rgba(0,0,0,0.7)",*/}
      {/*    fontFamily: "'Orbitron',sans-serif",*/}
      {/*  }}>&#x25CF;</div>*/}
      {/*  <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 800, color: "#ffd740" }}>{freeSpins} FS</span>*/}
      {/*</div>*/}
      {/*<div style={{*/}
      {/*  display: "flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 16,*/}
      {/*  background: "rgba(255,160,40,0.04)", border: "1px solid rgba(255,160,40,0.1)",*/}
      {/*}}>*/}
      {/*  <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 900, color: "#ffa028" }}>{countdownStr}</span>*/}
      {/*  <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 8, color: "rgba(255,160,40,0.5)", letterSpacing: "0.06em" }}>REMAINING</span>*/}
      {/*</div>*/}
    </div>
  );
}
