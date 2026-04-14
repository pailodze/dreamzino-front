"use client";

import type { ReactElement } from "react";
import type { Level } from "../types/cosmic-casino.types";
import MybcLogo from "./MybcLogo";

interface Props {
  sortedLevels: Level[];
  onLevelClick: (lv: Level) => void;
}

export default function DesktopLeftPanel({ sortedLevels, onLevelClick }: Props): ReactElement {
  return (
    <div className="desktopOnly" style={{
      position: "absolute", top: 0, left: 0, bottom: 0, width: 280, zIndex: 80,
      flexDirection: "column", padding: "20px 16px",
      background: "linear-gradient(180deg, rgba(5,2,18,0.97) 0%, rgba(8,4,24,0.95) 100%)",
      borderRight: "1px solid rgba(255,255,255,0.04)",
      overflowY: "auto",
    }}>
      <div style={{ marginBottom: 24, paddingTop: 8 }}><MybcLogo /></div>

      {/* Chapter Title */}
      <div style={{
        fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 900, letterSpacing: "0.15em",
        color: "#ffd232", marginBottom: 16,
        padding: "8px 12px", borderRadius: 10,
        background: "rgba(255,210,50,0.06)",
        border: "1px solid rgba(255,210,50,0.12)",
      }}>CHAPTER 1</div>

      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 12, textTransform: "uppercase" }}>Quest Progress</div>
      {sortedLevels.map((lv: Level) => {
        const done = lv.complete;
        const active = lv.unlocked && !done;
        const locked = !lv.unlocked;
        return (
          <div key={lv.id} onClick={() => onLevelClick(lv)} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 12, marginBottom: 6,
            cursor: "pointer",
            background: active ? `rgba(${lv.r},${lv.g},${lv.b},0.08)` : done ? "rgba(0,230,118,0.04)" : "rgba(255,255,255,0.01)",
            border: active ? `1px solid rgba(${lv.r},${lv.g},${lv.b},0.15)` : done ? "1px solid rgba(0,230,118,0.1)" : "1px solid rgba(255,255,255,0.03)",
            transition: "all 0.3s ease",
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: done ? "linear-gradient(135deg, #00e676, #00c853)" : active ? `rgba(${lv.r},${lv.g},${lv.b},0.15)` : "rgba(255,255,255,0.03)",
              border: done ? "none" : active ? `1.5px solid ${lv.accent}` : "1px solid rgba(255,255,255,0.06)",
            }}>
              {done ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 13L9.5 17.5L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : (
                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 900, color: active ? lv.accent : "rgba(255,255,255,0.12)" }}>{lv.id}</span>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontFamily: "'Orbitron',sans-serif", fontSize: 11, fontWeight: 800,
                color: done ? "#00e676" : active ? "#fff" : "rgba(255,255,255,0.2)",
                marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>{lv.name}</div>
              <div style={{
                fontFamily: "'Exo 2',sans-serif", fontSize: 9, fontWeight: 600,
                color: done ? "rgba(0,230,118,0.5)" : active ? `rgba(${lv.r},${lv.g},${lv.b},0.6)` : "rgba(255,255,255,0.12)",
              }}>{done ? "Completed" : locked ? "Locked" : lv.task}</div>
            </div>
            <div style={{
              padding: "3px 8px", borderRadius: 6, flexShrink: 0,
              background: done ? "rgba(0,230,118,0.08)" : `rgba(${lv.r},${lv.g},${lv.b},0.06)`,
              border: done ? "1px solid rgba(0,230,118,0.15)" : `1px solid rgba(${lv.r},${lv.g},${lv.b},0.1)`,
            }}>
              <span style={{
                fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800,
                color: done ? "#00e676" : active ? lv.accent : "rgba(255,255,255,0.15)",
              }}>{lv.rewardShort}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
