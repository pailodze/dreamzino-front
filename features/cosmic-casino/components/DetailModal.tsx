"use client";

import type { ReactElement, MouseEvent } from "react";
import type { Level } from "../types/cosmic-casino.types";
import CosmicIcon from "./CosmicIcon";

interface Props {
  level: Level;
  totalLevels: number;
  onClose: () => void;
  onAction: (lv: Level) => void;
  skippable?: boolean;
  onSkip?: (lv: Level) => void;
}

/* ── Per-island modal theme (derived from level color) ── */
function getModalBg(lv: Level): string {
  const r = Math.round(lv.r * 0.1);
  const g = Math.round(lv.g * 0.1);
  const b = Math.round(lv.b * 0.1);
  return `linear-gradient(165deg, #0a0a1a 0%, rgb(${r},${g},${b}) 50%, #0a0a1a 100%)`;
}

/* ── Generic (locked / completed / fallback) modal ── */
function GenericModal({ selected, totalLevels, onClose, onAction, skippable, onSkip }: { selected: Level; totalLevels: number; onClose: () => void; onAction: (lv: Level) => void; skippable?: boolean; onSkip?: (lv: Level) => void }): ReactElement {
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: "linear-gradient(170deg, rgba(24,20,48,0.98) 0%, rgba(8,4,20,0.99) 100%)",
      boxShadow: `0 0 0 1px rgba(${selected.r},${selected.g},${selected.b},0.1), 0 0 80px rgba(${selected.r},${selected.g},${selected.b},0.12), 0 30px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)`,
      animation: "modalPop 0.4s cubic-bezier(0.22,1,0.36,1)",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${selected.accent}80 50%, transparent 90%)` }} />
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px 10px" }}>
        <div style={{
          width: 52, height: 52, borderRadius: "50%", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: `radial-gradient(circle, rgba(${selected.r},${selected.g},${selected.b},0.12), transparent 70%)`,
          border: `2px solid rgba(${selected.r},${selected.g},${selected.b},0.2)`,
          boxShadow: `0 0 24px rgba(${selected.r},${selected.g},${selected.b},0.15)`,
        }}>
          <div style={{ filter: `drop-shadow(0 0 8px ${selected.accent})` }}>
            <CosmicIcon icon={selected.icon} color={selected.accent} size={26} />
          </div>
        </div>
        <div>
          <span style={{
            display: "inline-block", padding: "2px 10px", borderRadius: 8, marginBottom: 4,
            background: `rgba(${selected.r},${selected.g},${selected.b},0.08)`,
            border: `1px solid rgba(${selected.r},${selected.g},${selected.b},0.12)`,
            fontFamily: "'Exo 2', sans-serif", fontSize: 9, fontWeight: 700,
            color: `rgba(${selected.r},${selected.g},${selected.b},0.6)`,
            letterSpacing: "0.15em", textTransform: "uppercase",
          }}>STEP {selected.id} / {totalLevels}</span>
          <div style={{
            fontFamily: "'Orbitron', sans-serif", fontSize: 18, fontWeight: 900,
            color: selected.accent,
            textShadow: `0 0 20px rgba(${selected.r},${selected.g},${selected.b},0.4)`,
            letterSpacing: "0.03em",
          }}>{selected.name}</div>
        </div>
      </div>
      <div style={{ padding: "0 20px 20px" }}>
        <div style={{
          padding: "14px", borderRadius: 16, textAlign: "center", marginBottom: 14,
          background: selected.complete
            ? "rgba(0,230,118,0.04)"
            : `linear-gradient(135deg, rgba(${selected.r},${selected.g},${selected.b},0.08), rgba(${selected.r},${selected.g},${selected.b},0.02))`,
          border: `1.5px solid ${selected.complete ? "rgba(0,230,118,0.15)" : `rgba(${selected.r},${selected.g},${selected.b},0.15)`}`,
        }}>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.22)", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 6, fontFamily: "'Exo 2', sans-serif", fontWeight: 700 }}>
            {selected.complete ? "REWARD CLAIMED" : !selected.unlocked ? "REWARD · LOCKED" : "REWARD"}
          </div>
          <div style={{
            fontFamily: "'Orbitron', sans-serif", fontSize: 20, fontWeight: 900,
            color: selected.complete ? "#00e676" : !selected.unlocked ? "rgba(255,255,255,0.2)" : selected.accent,
            textShadow: selected.complete ? "0 0 16px rgba(0,230,118,0.4)" : !selected.unlocked ? "none" : `0 0 16px rgba(${selected.r},${selected.g},${selected.b},0.5)`,
            lineHeight: 1.2,
          }}>{selected.reward}</div>
        </div>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <div style={{ flex: 1, padding: "10px", borderRadius: 12, textAlign: "center", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900, color: "#fff" }}>{selected.id} / {totalLevels}</div>
            <div style={{ fontFamily: "'Exo 2', sans-serif", fontSize: 9, color: "rgba(255,255,255,0.22)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 3, fontWeight: 600 }}>Step</div>
          </div>
          <div style={{
            flex: 1, padding: "10px", borderRadius: 12, textAlign: "center",
            background: !selected.unlocked ? "rgba(255,60,60,0.04)" : "rgba(255,255,255,0.02)",
            border: !selected.unlocked ? "1px solid rgba(255,60,60,0.12)" : "1px solid rgba(255,255,255,0.04)",
          }}>
            <div style={{
              fontFamily: "'Orbitron', sans-serif", fontSize: 14, fontWeight: 900,
              color: selected.complete ? "#fff" : selected.unlocked ? "#fff" : "#ff4444",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            }}>
              {!selected.unlocked && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="11" width="14" height="10" rx="2" stroke="#ff4444" strokeWidth="2" fill="none" />
                  <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke="#ff4444" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
              )}
              {selected.complete ? "Done" : selected.unlocked ? "Active" : "Locked"}
            </div>
            <div style={{ fontFamily: "'Exo 2', sans-serif", fontSize: 9, color: !selected.unlocked ? "rgba(255,60,60,0.4)" : "rgba(255,255,255,0.22)", textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 3, fontWeight: 600 }}>Status</div>
          </div>
        </div>
        <button onClick={() => { if (selected.unlocked && !selected.complete) onAction(selected); }} style={{
          width: "100%", padding: 16, borderRadius: 16,
          fontFamily: "'Orbitron', sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.1em",
          cursor: (!selected.unlocked || selected.complete) ? "not-allowed" : "pointer",
          background: !selected.unlocked ? "rgba(255,60,60,0.04)" : selected.complete ? "rgba(0,230,118,0.08)" : `linear-gradient(135deg, ${selected.accent}, ${selected.accent}88)`,
          color: !selected.unlocked ? "rgba(255,60,60,0.35)" : selected.complete ? "#00e676" : "rgba(0,0,0,0.85)",
          border: !selected.unlocked ? "1px solid rgba(255,60,60,0.12)" : "none",
          boxShadow: !selected.unlocked ? "none" : selected.complete ? "0 0 16px rgba(0,230,118,0.1)" : `0 8px 30px rgba(${selected.r},${selected.g},${selected.b},0.3), 0 2px 0 rgba(255,255,255,0.2) inset`,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          {!selected.unlocked && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="rgba(255,60,60,0.35)" strokeWidth="2" fill="none" />
              <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke="rgba(255,60,60,0.35)" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          )}
          {!selected.unlocked ? `COMPLETE STEP ${selected.id - 1} FIRST` : selected.complete ? "COMPLETED" : `${selected.task.toUpperCase()}`}
        </button>
        {skippable && onSkip && !selected.complete && (
          <button onClick={() => onSkip(selected)} style={{
            width: "100%", marginTop: 8, padding: 14, borderRadius: 14,
            border: "1px solid rgba(255,160,40,0.25)", background: "rgba(255,160,40,0.06)",
            fontFamily: "'Orbitron', sans-serif", fontSize: 11, fontWeight: 800, letterSpacing: "0.1em",
            color: "rgba(255,160,40,0.7)", cursor: "pointer",
          }}>SKIP THIS STEP</button>
        )}
        <button onClick={onClose} style={{
          width: "100%", marginTop: 8, padding: 12, borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.04)", background: "transparent",
          fontFamily: "'Exo 2', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.2)", cursor: "pointer", letterSpacing: "0.1em", fontWeight: 600,
        }}>CLOSE</button>
      </div>
    </div>
  );
}

/* ── KYC Verification Modal ── */
function KycModal({ selected, onClose, onAction }: { selected: Level; onClose: () => void; onAction: (lv: Level) => void }): ReactElement {
  const { r, g, b, accent } = selected;
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: getModalBg(selected),
      border: `1px solid rgba(${r},${g},${b},0.15)`,
      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(${r},${g},${b},0.05)`,
      animation: "modalPop 0.4s ease-out",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accent} 50%, transparent 90%)` }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(circle, rgba(${r},${g},${b},0.12), transparent 70%)`,
            border: `2px solid rgba(${r},${g},${b},0.2)`,
            boxShadow: `0 0 24px rgba(${r},${g},${b},0.15)`,
          }}>
            <div style={{ filter: `drop-shadow(0 0 8px ${accent})` }}>
              <CosmicIcon icon={selected.icon} color={accent} size={30} />
            </div>
          </div>
        </div>
        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff",
          marginBottom: 8,
        }}>{selected.name.toUpperCase()}</div>
        <div style={{
          fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)",
          marginBottom: 24, lineHeight: 1.5,
        }}>{selected.task} to unlock {selected.reward} and continue your journey.</div>

        <div style={{
          padding: "16px", borderRadius: 16, marginBottom: 12, textAlign: "left",
          background: `rgba(${r},${g},${b},0.04)`, border: `1px solid rgba(${r},${g},${b},0.1)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", marginBottom: 10 }}>WHY DO WE NEED IT</div>
          {["Faster & guaranteed withdrawals", "Exclusive no-wagering bonuses", "Higher deposit & withdrawal limits"].map((item, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, background: `rgba(${r},${g},${b},0.1)`, border: `1px solid rgba(${r},${g},${b},0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800, color: accent }}>{idx + 1}</span>
              </div>
              <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{
          padding: "10px", borderRadius: 12, marginBottom: 16,
          background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: {selected.reward.toUpperCase()}</span>
        </div>

        <button onClick={() => onAction(selected)} style={{
          width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer",
          fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em",
          color: "rgba(0,0,0,0.85)",
          background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
          boxShadow: `0 8px 30px rgba(${r},${g},${b},0.25), 0 2px 0 rgba(255,255,255,0.2) inset`,
        }}>START {selected.name.toUpperCase()}</button>

        <button onClick={onClose} style={{
          width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none",
          cursor: "pointer", background: "transparent",
          fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600,
          color: "rgba(255,255,255,0.2)",
        }}>Maybe Later</button>
      </div>
    </div>
  );
}

/* ── Phone Verification Modal ── */
function PhoneModal({ selected, onClose, onAction }: { selected: Level; onClose: () => void; onAction: (lv: Level) => void }): ReactElement {
  const { r, g, b, accent } = selected;
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: getModalBg(selected),
      border: `1px solid rgba(${r},${g},${b},0.15)`,
      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(${r},${g},${b},0.05)`,
      animation: "modalPop 0.4s ease-out",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accent} 50%, transparent 90%)` }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(circle, rgba(${r},${g},${b},0.12), transparent 70%)`,
            border: `2px solid rgba(${r},${g},${b},0.2)`,
            boxShadow: `0 0 24px rgba(${r},${g},${b},0.15)`,
          }}>
            <div style={{ filter: `drop-shadow(0 0 8px ${accent})` }}>
              <CosmicIcon icon={selected.icon} color={accent} size={30} />
            </div>
          </div>
        </div>
        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff",
          marginBottom: 8,
        }}>{selected.name.toUpperCase()}</div>
        <div style={{
          fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)",
          marginBottom: 24, lineHeight: 1.5,
        }}>{selected.task} to unlock {selected.reward} on your next deposit.</div>

        <div style={{
          padding: "16px", borderRadius: 16, marginBottom: 12, textAlign: "left",
          background: `rgba(${r},${g},${b},0.04)`, border: `1px solid rgba(${r},${g},${b},0.1)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", marginBottom: 10 }}>WHY VERIFY YOUR PHONE</div>
          {["Secure your account with 2FA", "Instant withdrawal notifications", "Unlock exclusive cashback rewards"].map((item, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, background: `rgba(${r},${g},${b},0.1)`, border: `1px solid rgba(${r},${g},${b},0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800, color: accent }}>{idx + 1}</span>
              </div>
              <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{
          padding: "10px", borderRadius: 12, marginBottom: 16,
          background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: {selected.reward.toUpperCase()}</span>
        </div>

        <button onClick={() => onAction(selected)} style={{
          width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer",
          fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em",
          color: "#fff",
          background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
          boxShadow: `0 8px 30px rgba(${r},${g},${b},0.25), 0 2px 0 rgba(255,255,255,0.1) inset`,
        }}>{selected.task.toUpperCase()}</button>

        <button onClick={onClose} style={{
          width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none",
          cursor: "pointer", background: "transparent",
          fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600,
          color: "rgba(255,255,255,0.2)",
        }}>Maybe Later</button>
      </div>
    </div>
  );
}

/* ── Telegram Verification Modal ── */
function TelegramModal({ selected, onClose, onAction }: { selected: Level; onClose: () => void; onAction: (lv: Level) => void }): ReactElement {
  const { r, g, b, accent } = selected;
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: getModalBg(selected),
      border: `1px solid rgba(${r},${g},${b},0.15)`,
      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(${r},${g},${b},0.05)`,
      animation: "modalPop 0.4s ease-out",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accent} 50%, transparent 90%)` }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(circle, rgba(${r},${g},${b},0.12), transparent 70%)`,
            border: `2px solid rgba(${r},${g},${b},0.2)`,
            boxShadow: `0 0 24px rgba(${r},${g},${b},0.15)`,
          }}>
            <div style={{ filter: `drop-shadow(0 0 8px ${accent})` }}>
              <CosmicIcon icon={selected.icon} color={accent} size={30} />
            </div>
          </div>
        </div>
        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff",
          marginBottom: 20,
        }}>{selected.name.toUpperCase()}</div>

        {/* Step 1 */}
        <div style={{
          padding: "14px 16px", borderRadius: 14, marginBottom: 12, textAlign: "left",
          background: `rgba(${r},${g},${b},0.05)`, border: `1px solid rgba(${r},${g},${b},0.1)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 6 }}>STEP 1 — JOIN OUR TELEGRAM</div>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>Click below to join our Telegram channel and claim your bonus.</div>
        </div>

        {/* Step 2 */}
        <div style={{
          padding: "14px 16px", borderRadius: 14, marginBottom: 12, textAlign: "left",
          background: `rgba(${r},${g},${b},0.03)`, border: `1px solid rgba(${r},${g},${b},0.06)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 6 }}>STEP 2 — VERIFY YOUR ACCOUNT</div>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>Send your verification code to the bot to link your account.</div>
        </div>

        {/* Step 3 */}
        <div style={{
          padding: "14px 16px", borderRadius: 14, marginBottom: 20, textAlign: "left",
          background: `rgba(${r},${g},${b},0.03)`, border: `1px solid rgba(${r},${g},${b},0.06)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em" }}>STEP 3 — CLAIM YOUR {selected.reward.toUpperCase()}</div>
        </div>

        {/* Reward preview */}
        <div style={{
          padding: "10px", borderRadius: 12, marginBottom: 16,
          background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: {selected.reward.toUpperCase()}</span>
        </div>

        <button onClick={() => onAction(selected)} style={{
          width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer",
          fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em",
          color: "#fff",
          background: `linear-gradient(135deg, ${accent}cc, ${accent})`,
          boxShadow: `0 8px 30px rgba(${r},${g},${b},0.25), 0 2px 0 rgba(255,255,255,0.1) inset`,
        }}>{selected.task.toUpperCase()}</button>

        <button onClick={onClose} style={{
          width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none",
          cursor: "pointer", background: "transparent",
          fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600,
          color: "rgba(255,255,255,0.2)",
        }}>Maybe Later</button>
      </div>
    </div>
  );
}

/* ── Deposit / Mega Spin Modal ── */
function DepositPreviewModal({ selected, onClose, onAction }: { selected: Level; onClose: () => void; onAction: (lv: Level) => void }): ReactElement {
  const { r, g, b, accent } = selected;
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: getModalBg(selected),
      border: `1px solid rgba(${r},${g},${b},0.15)`,
      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(${r},${g},${b},0.05)`,
      animation: "modalPop 0.4s ease-out",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accent} 50%, transparent 90%)` }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(circle, rgba(${r},${g},${b},0.12), transparent 70%)`,
            border: `2px solid rgba(${r},${g},${b},0.2)`,
            boxShadow: `0 0 24px rgba(${r},${g},${b},0.15)`,
          }}>
            <div style={{ filter: `drop-shadow(0 0 8px ${accent})` }}>
              <CosmicIcon icon={selected.icon} color={accent} size={30} />
            </div>
          </div>
        </div>

        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff",
          marginBottom: 6,
        }}>{selected.name.toUpperCase()}</div>

        <div style={{
          fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)",
          marginBottom: 24, lineHeight: 1.6,
        }}>{selected.task} and unlock {selected.reward}!</div>

        {/* Reward highlight */}
        <div style={{
          padding: "16px", borderRadius: 16, marginBottom: 20,
          background: `rgba(${r},${g},${b},0.05)`, border: `1px solid rgba(${r},${g},${b},0.12)`,
        }}>
          <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 900, color: accent, marginBottom: 4 }}>{selected.reward}</div>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 11, color: `rgba(${r},${g},${b},0.4)`, letterSpacing: "0.15em" }}>REWARD</div>
        </div>

        {/* Info note */}
        <div style={{
          padding: "12px 16px", borderRadius: 12, marginBottom: 20,
          background: `rgba(${r},${g},${b},0.06)`, border: `1px solid rgba(${r},${g},${b},0.12)`,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke={`rgba(${r},${g},${b},0.5)`} strokeWidth="2"/><path d="M12 8v5" stroke={`rgba(${r},${g},${b},0.6)`} strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="16" r="1" fill={`rgba(${r},${g},${b},0.6)`}/></svg>
          <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.55)" }}>{selected.task}</span>
        </div>

        <button onClick={() => onAction(selected)} style={{
          width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer",
          fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em",
          color: "rgba(0,0,0,0.85)",
          background: `linear-gradient(135deg, ${accent}, ${accent}dd)`,
          boxShadow: `0 8px 30px rgba(${r},${g},${b},0.25), 0 2px 0 rgba(255,255,255,0.2) inset`,
          position: "relative", overflow: "hidden",
        }}>
          {selected.task.toUpperCase()}
          <div style={{
            position: "absolute", top: 0, width: "40%", height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            animation: "ctaShine 2.5s ease-in-out infinite",
            pointerEvents: "none",
          }} />
        </button>

        <button onClick={onClose} style={{
          width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none",
          cursor: "pointer", background: "transparent",
          fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600,
          color: "rgba(255,255,255,0.2)",
        }}>Maybe Later</button>
      </div>
    </div>
  );
}

/* ── Welcome Spin Modal ── */
function WelcomeSpinModal({ selected, onClose, onAction }: { selected: Level; onClose: () => void; onAction: (lv: Level) => void }): ReactElement {
  const { r, g, b, accent } = selected;
  return (
    <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
      width: "min(92vw, 380px)", borderRadius: 24, overflow: "hidden",
      background: getModalBg(selected),
      border: `1px solid rgba(${r},${g},${b},0.15)`,
      boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(${r},${g},${b},0.05)`,
      animation: "modalPop 0.4s ease-out",
    }}>
      <div style={{ height: 2, background: `linear-gradient(90deg, transparent 10%, ${accent} 50%, transparent 90%)` }} />
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            background: `radial-gradient(circle, rgba(${r},${g},${b},0.12), transparent 70%)`,
            border: `2px solid rgba(${r},${g},${b},0.2)`,
            boxShadow: `0 0 24px rgba(${r},${g},${b},0.15)`,
          }}>
            <div style={{ filter: `drop-shadow(0 0 8px ${accent})` }}>
              <CosmicIcon icon={selected.icon} color={accent} size={30} />
            </div>
          </div>
        </div>
        <div style={{
          fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff",
          marginBottom: 8,
        }}>{selected.name.toUpperCase()}</div>
        <div style={{
          fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)",
          marginBottom: 24, lineHeight: 1.5,
        }}>{selected.task} to win up to <span style={{ color: accent, fontWeight: 700 }}>{selected.reward}</span>! Your cosmic journey starts here.</div>

        <div style={{
          padding: "16px", borderRadius: 16, marginBottom: 12, textAlign: "left",
          background: `rgba(${r},${g},${b},0.04)`, border: `1px solid rgba(${r},${g},${b},0.1)`,
        }}>
          <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", marginBottom: 10 }}>POSSIBLE PRIZES</div>
          {["150% Deposit Bonus + 50 Free Spins", "75% Deposit Bonus", "20 Free Spins", "10 Free Spins"].map((item, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 20, height: 20, borderRadius: 6, background: `rgba(${r},${g},${b},0.1)`, border: `1px solid rgba(${r},${g},${b},0.2)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 9, fontWeight: 800, color: accent }}>{idx === 0 ? "\u2605" : "\u2022"}</span>
              </div>
              <span style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: idx === 0 ? accent : "rgba(255,255,255,0.7)", fontWeight: idx === 0 ? 700 : 400 }}>{item}</span>
            </div>
          ))}
        </div>

        <div style={{
          padding: "10px", borderRadius: 12, marginBottom: 16,
          background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: {selected.reward.toUpperCase()}</span>
        </div>

        <button onClick={() => onAction(selected)} style={{
          width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: "pointer",
          fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em",
          color: "rgba(0,0,0,0.85)",
          background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
          boxShadow: `0 8px 30px rgba(${r},${g},${b},0.25), 0 2px 0 rgba(255,255,255,0.2) inset`,
          position: "relative", overflow: "hidden",
        }}>
          {selected.task.toUpperCase()}
          <div style={{
            position: "absolute", top: 0, width: "40%", height: "100%",
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            animation: "ctaShine 2.5s ease-in-out infinite",
            pointerEvents: "none",
          }} />
        </button>

        <button onClick={onClose} style={{
          width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none",
          cursor: "pointer", background: "transparent",
          fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600,
          color: "rgba(255,255,255,0.2)",
        }}>Maybe Later</button>
      </div>
    </div>
  );
}

/* ── Main DetailModal ── */
export default function DetailModal({ level: selected, totalLevels, onClose, onAction, skippable, onSkip }: Props): ReactElement {
  const isActive = selected.unlocked && !selected.complete;

  // Choose the right modal variant for active (unlocked, non-complete) islands
  // Matches by icon (linked to event type via iconKey) so position doesn't matter
  const renderModal = (): ReactElement => {
    if (!isActive) {
      return <GenericModal selected={selected} totalLevels={totalLevels} onClose={onClose} onAction={onAction} skippable={skippable} onSkip={onSkip} />;
    }
    switch (selected.icon) {
      case "wheel": return <WelcomeSpinModal selected={selected} onClose={onClose} onAction={onAction} />;
      case "phone": return <PhoneModal selected={selected} onClose={onClose} onAction={onAction} />;
      case "kyc": return <KycModal selected={selected} onClose={onClose} onAction={onAction} />;
      case "telegram": return <TelegramModal selected={selected} onClose={onClose} onAction={onAction} />;
      case "deposit": return <DepositPreviewModal selected={selected} onClose={onClose} onAction={onAction} />;
      default: return <GenericModal selected={selected} totalLevels={totalLevels} onClose={onClose} onAction={onAction} skippable={skippable} onSkip={onSkip} />;
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 550, background: "rgba(0,0,10,0.85)", backdropFilter: "blur(12px)",
      animation: "fadeIn 0.3s ease-out",
    }} onClick={onClose}>
      {renderModal()}
    </div>
  );
}
