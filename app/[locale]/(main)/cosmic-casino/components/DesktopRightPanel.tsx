"use client";

import type { ReactElement } from "react";
import type { Level, Bonuses, BonusDisplay } from "../types/cosmic-casino.types";

interface Props {
  freeSpins: number;
  bonuses: Bonuses;
  sortedLevels: Level[];
}

export default function DesktopRightPanel({ freeSpins, bonuses, sortedLevels }: Props): ReactElement {
  return (
    <div className="desktopOnly" style={{
      position: "absolute", top: 0, right: 0, bottom: 0, width: 260, zIndex: 10,
      flexDirection: "column", padding: "20px 16px",
      background: "linear-gradient(180deg, rgba(5,2,18,0.97) 0%, rgba(8,4,24,0.95) 100%)",
      borderLeft: "1px solid rgba(255,255,255,0.04)",
      overflowY: "auto",
    }}>
      {/* Free Spins counter */}
      <div style={{
        padding: "20px 16px", borderRadius: 16, marginBottom: 20, textAlign: "center",
        background: "linear-gradient(135deg, rgba(255,215,64,0.08), rgba(255,180,0,0.03))",
        border: "1px solid rgba(255,215,64,0.15)",
      }}>
        <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 10, textTransform: "uppercase" }}>Free Spins Balance</div>
        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 36, fontWeight: 900, color: "#ffd740",
          textShadow: "0 0 24px rgba(255,215,64,0.3)",
          lineHeight: 1,
        }}>{freeSpins}</div>
        <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,215,64,0.3)", marginTop: 6 }}>spins available</div>
      </div>

      {/* Active Bonuses */}
      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: 12, textTransform: "uppercase" }}>Active Bonuses</div>
      {([
        bonuses.depositBonus && { label: "Deposit Bonus", value: bonuses.depositBonus, color: "#ffd232", rgb: "255,210,50" },
        bonuses.cashback && { label: "Cashback", value: bonuses.cashback, color: "#ff3278", rgb: "255,50,120" },
        bonuses.telegramBonus && { label: "Telegram Bonus", value: bonuses.telegramBonus, color: "#00b4ff", rgb: "0,180,255" },
        bonuses.megaSpinPrize && { label: "Mega Spin Prize", value: bonuses.megaSpinPrize, color: "#ffa028", rgb: "255,160,40" },
        bonuses.referralBonus && { label: "Referral Bonus", value: bonuses.referralBonus, color: "#00c896", rgb: "0,200,150" },
        bonuses.reloadBonus && { label: "Reload Bonus", value: bonuses.reloadBonus, color: "#ffb432", rgb: "255,180,50" },
      ].filter(Boolean) as BonusDisplay[]).map((b: BonusDisplay, idx: number) => (
        <div key={idx} style={{
          padding: "10px 12px", borderRadius: 10, marginBottom: 6,
          background: `rgba(${b.rgb},0.05)`,
          border: `1px solid rgba(${b.rgb},0.1)`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.35)" }}>{b.label}</span>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, color: b.color }}>{b.value}</span>
        </div>
      ))}
      {!(bonuses.depositBonus || bonuses.cashback || bonuses.telegramBonus || bonuses.megaSpinPrize) && (
        <div style={{
          padding: "20px 14px", borderRadius: 12, textAlign: "center",
          background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)",
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 11, color: "rgba(255,255,255,0.15)", lineHeight: 1.5 }}>Complete quests to earn bonuses</div>
        </div>
      )}

      {/* Journey Rewards — timeline style */}
      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 800, color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginTop: 24, marginBottom: 14, textTransform: "uppercase" }}>Journey Rewards</div>
      <div style={{ position: "relative", paddingLeft: 22 }}>
        {/* Vertical line */}
        <div style={{ position: "absolute", left: 6, top: 8, bottom: 8, width: 1.5, borderRadius: 1, background: "rgba(255,255,255,0.04)" }} />
        {/* Green progress line */}
        {(() => {
          const completedCount = sortedLevels.filter((l: Level) => l.complete).length;
          if (completedCount === 0) return null;
          const h = Math.min(100, (completedCount / sortedLevels.length) * 100);
          return <div style={{ position: "absolute", left: 6, top: 8, width: 1.5, borderRadius: 1, background: "linear-gradient(180deg, #00e676, rgba(0,230,118,0.3))", height: `calc(${h}% - 16px)` }} />;
        })()}
        {sortedLevels.map((lv: Level) => {
          const done = lv.complete;
          const active = lv.unlocked && !done;
          return (
            <div key={lv.id} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "6px 0", position: "relative",
            }}>
              {/* Dot */}
              <div style={{
                position: "absolute", left: done ? -19 : -18, top: "50%", transform: "translateY(-50%)",
                width: done ? 10 : 8, height: done ? 10 : 8, borderRadius: "50%",
                background: done ? "#00e676" : active ? lv.accent : "rgba(255,255,255,0.08)",
                boxShadow: done ? "0 0 6px rgba(0,230,118,0.4)" : active ? `0 0 6px ${lv.accent}40` : "none",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {done && <svg width="6" height="6" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
              {/* Name + reward */}
              <span style={{
                fontFamily: "'Exo 2',sans-serif", fontSize: 11, fontWeight: done ? 700 : 500,
                color: done ? "rgba(0,230,118,0.6)" : active ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.18)",
                flex: 1,
              }}>{lv.name}</span>
              <span style={{
                fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800,
                color: done ? "rgba(0,230,118,0.5)" : active ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.08)",
              }}>{lv.rewardShort}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
