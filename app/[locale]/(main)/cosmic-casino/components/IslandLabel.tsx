"use client";

import type { ReactElement, MutableRefObject } from "react";
import type { Level, IconType } from "../types/cosmic-casino.types";
import { getSides, PAD_TOP, NODE_GAP } from "../constants/cosmic-casino.constants";
import CosmicIcon from "./CosmicIcon";

interface Props {
  level: Level;
  index: number;
  canvasWidth: number;
  islandElsRef: MutableRefObject<(HTMLDivElement | null)[]>;
  onLevelClick: (lv: Level) => void;
  totalLevels: number;
  isSpring?: boolean;
}

export default function IslandLabel({ level: lv, index: i, canvasWidth, islandElsRef, onLevelClick, totalLevels, isSpring }: Props): ReactElement {
  const sides = getSides(totalLevels);
  const sx = sides[i] * canvasWidth;
  const sy = PAD_TOP + i * NODE_GAP;
  const jp = i === 0; // first in array = last island (reversed order, highest id)
  const locked = !lv.unlocked;
  const isKycPending = lv.kycStatus === "PENDING";
  const isKycRejected = lv.kycStatus === "REJECTED";
  const iconColor = isKycRejected ? "#ff4444" : isKycPending ? "#ffa028" : lv.accent;

  return (
    <div ref={(el: HTMLDivElement | null) => { islandElsRef.current[i] = el; }} style={{
      position: "absolute", top: sy - 55, left: sx - (jp ? 130 : 110), width: jp ? 260 : 220, height: jp ? 240 : 200,
      cursor: "pointer", zIndex: 25, willChange: "transform",
    }} onClick={() => onLevelClick(lv)}>
      {/* icon above portal */}
      <div style={{
        position: "absolute", top: jp ? 39 : 65, left: "50%", transform: "translateX(-50%)",
        zIndex: 30,
        opacity: locked ? 0.3 : 1,
        transition: "opacity 0.8s ease",
      }}>
        <CosmicIcon icon={lv.icon} color={iconColor} size={jp ? 40 : 28} />
      </div>

      {/* Prize bubble — shown when completed or pending */}
      {(lv.complete || lv.pending) && (() => {
        const isPrizePending = lv.pending || (lv.complete && lv.bonusState !== "active");
        const isComingSoon = jp && lv.complete;
        const clr = isComingSoon ? "#ffd232" : isPrizePending ? "#ffa028" : "#00e676";
        const clrRgb = isComingSoon ? "255,210,50" : isPrizePending ? "255,160,40" : "0,230,118";
        return (
          <div style={{
            position: "absolute", top: jp ? 85 : 100, left: "50%", transform: "translateX(-50%)",
            zIndex: 31, pointerEvents: "none",
            display: "flex", alignItems: "center", gap: 6,
            padding: "6px 14px", borderRadius: 20,
            background: `linear-gradient(135deg, rgba(${clrRgb},0.35), rgba(${clrRgb},0.25))`,
            border: `1.5px solid rgba(${clrRgb},0.7)`,
            boxShadow: `0 0 16px rgba(${clrRgb},0.4), 0 0 6px rgba(${clrRgb},0.2) inset`,
            backdropFilter: "blur(6px)",
            whiteSpace: "nowrap",
            animation: "fadeIn 0.5s ease-out",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              {(lv.rewardShort.includes("FS") || lv.rewardShort.includes("Spin")) ? (
                <>
                  <circle cx="12" cy="12" r="9" stroke={clr} strokeWidth="2" fill="none" />
                  <path d="M12 3 C12 3 16 8 16 12 C16 16 12 21 12 21" stroke={clr} strokeWidth="1.5" fill="none" />
                  <path d="M12 3 C12 3 8 8 8 12 C8 16 12 21 12 21" stroke={clr} strokeWidth="1.5" fill="none" />
                  <line x1="3" y1="12" x2="21" y2="12" stroke={clr} strokeWidth="1.5" />
                </>
              ) : lv.rewardShort.includes("CB") || lv.rewardShort.includes("%") ? (
                <>
                  <circle cx="8" cy="8" r="3" stroke={clr} strokeWidth="2" fill="none" />
                  <circle cx="16" cy="16" r="3" stroke={clr} strokeWidth="2" fill="none" />
                  <line x1="18" y1="6" x2="6" y2="18" stroke={clr} strokeWidth="2" strokeLinecap="round" />
                </>
              ) : lv.rewardShort.includes("$") ? (
                <>
                  <circle cx="12" cy="12" r="9" stroke={clr} strokeWidth="2" fill="none" />
                  <path d="M12 6 L12 18 M9 9 C9 7.5 15 7.5 15 9.5 C15 11.5 9 11.5 9 14 C9 16 15 16.5 15 15" stroke={clr} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                </>
              ) : (
                <polygon points="12,3 14.5,9 21,9 16,13.5 18,20 12,16 6,20 8,13.5 3,9 9.5,9" stroke={clr} strokeWidth="1.5" fill={`rgba(${clrRgb},0.15)`} />
              )}
            </svg>
            <span style={{
              fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 900,
              color: "#fff", letterSpacing: "0.05em",
              textShadow: `0 0 8px rgba(${clrRgb},0.8), 0 1px 2px rgba(0,0,0,0.5)`,
            }}>{lv.rewardShort}</span>
          </div>
        );
      })()}

      {/* label card below island */}
      <div style={{
        position: "absolute", bottom: -16, left: "50%", transform: "translateX(-50%)",
        textAlign: "center", whiteSpace: "nowrap",
        padding: locked ? "8px 18px" : "10px 20px 12px", borderRadius: 16,
        background: isSpring
          ? (locked ? "rgba(30,30,40,0.5)" : `linear-gradient(135deg, rgba(${lv.r},${lv.g},${lv.b},0.18) 0%, rgba(20,20,30,0.7) 100%)`)
          : (locked ? "rgba(5,3,15,0.65)" : "rgba(5,3,15,0.75)"),
        backdropFilter: isSpring ? "blur(16px) saturate(1.8)" : "blur(8px)",
        WebkitBackdropFilter: isSpring ? "blur(16px) saturate(1.8)" : "blur(8px)",
        border: isKycRejected ? "1px solid rgba(255,60,60,0.3)"
          : isKycPending ? "1px solid rgba(255,160,40,0.3)"
          : isSpring
            ? (locked ? "1px solid rgba(255,255,255,0.06)" : `1px solid rgba(${lv.r},${lv.g},${lv.b},0.35)`)
            : (locked ? "1px solid rgba(255,255,255,0.04)" : `1px solid rgba(${lv.r},${lv.g},${lv.b},0.2)`),
        boxShadow: isKycRejected ? "0 4px 16px rgba(255,60,60,0.15)"
          : isKycPending ? "0 4px 16px rgba(255,160,40,0.15)"
          : isSpring && !locked
            ? `0 8px 24px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(255,255,255,0.08) inset, 0 1px 0 rgba(255,255,255,0.1) inset`
            : "0 4px 16px rgba(0,0,0,0.4)",
        opacity: locked ? (isSpring ? 0.45 : 0.5) : 1,
        transition: "all 0.8s ease",
      }}>
        {/* level name */}
        <div style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: 13, fontWeight: 900,
          color: isKycRejected ? "#ff4444" : isKycPending ? "#ffa028" : locked ? "rgba(255,255,255,0.3)" : "#fff",
          letterSpacing: "0.08em", textTransform: "uppercase",
          textShadow: isSpring ? "none" : "0 1px 6px rgba(0,0,0,0.8)",
          transition: "color 0.8s ease, text-shadow 0.8s ease",
        }}>{lv.name}</div>

        {/* status row */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 7,
        }}>
          {lv.complete && jp ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 14px", borderRadius: 10,
              background: "linear-gradient(135deg, rgba(255,210,50,0.12), rgba(255,170,0,0.06))",
              border: "1px solid rgba(255,210,50,0.3)",
              boxShadow: "0 0 12px rgba(255,210,50,0.15)",
            }}>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 800,
                color: "#ffd232", letterSpacing: "0.05em",
              }}>COMING SOON</span>
            </span>
          ) : lv.complete ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: isSpring ? 4 : 5,
              padding: isSpring ? "4px 12px" : "5px 14px", borderRadius: isSpring ? 20 : 10,
              background: isSpring
                ? "linear-gradient(135deg, rgba(0,200,100,0.25), rgba(0,180,80,0.15))"
                : "linear-gradient(135deg, rgba(0,230,118,0.15), rgba(0,200,80,0.08))",
              border: isSpring ? "1px solid rgba(0,200,100,0.4)" : "1px solid rgba(0,230,118,0.3)",
            }}>
              <span style={{ color: isSpring ? "#00a854" : "#00e676", fontSize: isSpring ? 11 : 13, lineHeight: 1 }}>&#10003;</span>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: isSpring ? 10 : 13, fontWeight: 800,
                color: isSpring ? "#00a854" : "#00e676", letterSpacing: "0.05em",
              }}>{isSpring ? "DONE" : "COMPLETED"}</span>
            </span>
          ) : lv.pending ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 14px", borderRadius: 10,
              background: "linear-gradient(135deg, rgba(255,160,40,0.15), rgba(255,120,0,0.08))",
              border: "1px solid rgba(255,160,40,0.4)",
              boxShadow: "0 0 12px rgba(255,160,40,0.2)",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#ffa028" strokeWidth="2" fill="none" />
                <path d="M12 7v5l3 3" stroke="#ffa028" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 800,
                color: "#ffa028", letterSpacing: "0.05em",
                textShadow: "0 0 8px rgba(255,160,40,0.5)",
              }}>PENDING</span>
            </span>
          ) : lv.kycStatus === "PENDING" ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 14px", borderRadius: 10,
              background: "linear-gradient(135deg, rgba(255,160,40,0.15), rgba(255,120,0,0.08))",
              border: "1px solid rgba(255,160,40,0.4)",
              boxShadow: "0 0 12px rgba(255,160,40,0.2)",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#ffa028" strokeWidth="2" fill="none" />
                <path d="M12 7v5l3 3" stroke="#ffa028" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 800,
                color: "#ffa028", letterSpacing: "0.05em",
                textShadow: "0 0 8px rgba(255,160,40,0.5)",
              }}>KYC PENDING</span>
            </span>
          ) : lv.kycStatus === "REJECTED" ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 14px", borderRadius: 10,
              background: "linear-gradient(135deg, rgba(255,60,60,0.15), rgba(255,30,30,0.08))",
              border: "1px solid rgba(255,60,60,0.4)",
              boxShadow: "0 0 12px rgba(255,60,60,0.2)",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#ff4444" strokeWidth="2" fill="none" />
                <path d="M8 8l8 8M16 8l-8 8" stroke="#ff4444" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 800,
                color: "#ff4444", letterSpacing: "0.05em",
                textShadow: "0 0 8px rgba(255,60,60,0.5)",
              }}>KYC REJECTED</span>
            </span>
          ) : locked && lv.lockedButCompleted ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "5px 14px", borderRadius: 10,
              background: "rgba(0,230,118,0.08)",
              border: "1px solid rgba(0,230,118,0.2)",
            }}>
              <span style={{ color: "rgba(0,230,118,0.6)", fontSize: 13, lineHeight: 1 }}>&#10003;</span>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: 10, fontWeight: 800,
                color: "rgba(0,230,118,0.5)", letterSpacing: "0.05em",
              }}>CLEAR PREVIOUS STAGE</span>
            </span>
          ) : locked ? (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: isSpring ? 4 : 5,
              padding: "5px 14px", borderRadius: isSpring ? 20 : 10,
              background: isSpring ? "rgba(255,255,255,0.05)" : `rgba(${lv.r},${lv.g},${lv.b},0.06)`,
              border: isSpring ? "1px solid rgba(255,255,255,0.06)" : `1px solid rgba(${lv.r},${lv.g},${lv.b},0.12)`,
            }}>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: isSpring ? 12 : 13, fontWeight: isSpring ? 900 : 800,
                color: isSpring ? "rgba(255,255,255,0.25)" : `rgba(${lv.r},${lv.g},${lv.b},0.5)`,
                letterSpacing: "0.05em", textShadow: "none",
              }}>{lv.rewardShort}</span>
            </span>
          ) : (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: isSpring ? 4 : 5,
              padding: "5px 14px", borderRadius: isSpring ? 20 : 10,
              background: isSpring ? "rgba(0,0,0,0.35)" : `rgba(${lv.r},${lv.g},${lv.b},0.1)`,
              border: isSpring ? `1px solid ${lv.accent}88` : `1px solid rgba(${lv.r},${lv.g},${lv.b},0.2)`,
            }}>
              <span style={{
                fontFamily: "'Orbitron', sans-serif", fontSize: isSpring ? 12 : 13, fontWeight: 900,
                color: lv.accent, letterSpacing: "0.05em",
                textShadow: isSpring ? "none" : `0 0 10px rgba(${lv.r},${lv.g},${lv.b},0.5)`,
              }}>{lv.rewardShort}</span>
            </span>
          )}
        </div>
      </div>

      {/* Active island pointer */}
      {!locked && !lv.complete && (
        <div style={{
          position: "absolute", bottom: -48, left: "50%",
          zIndex: 32, pointerEvents: "none",
          animation: "pointerBounce 1.5s ease-in-out infinite",
          fontSize: 26,
          filter: `drop-shadow(0 0 10px rgba(${lv.r},${lv.g},${lv.b},0.9))`,
        }}>
          👆
        </div>
      )}
    </div>
  );
}
