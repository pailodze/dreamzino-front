"use client";

import { useState, useRef, useEffect, useCallback, type ReactElement, type MouseEvent } from "react";
import type { WheelOfFortuneProps, WheelPhase } from "../types/cosmic-casino.types";
import { WHEEL_PRIZES, JACKPOT_INDEX } from "../constants/cosmic-casino.constants";
import ConfettiCanvas from "./ConfettiCanvas";
import useAuthStore from "@/shared/stores/auth.store";

export default function WheelOfFortune({ onClose, onWin, prizes = WHEEL_PRIZES, title = "WHEEL OF FORTUNE", countdownStr = "23:59:59", stageNumber = 1, isMegaWheel = false, journeySteps, conditionsText }: WheelOfFortuneProps): ReactElement {
  const isAuthorized = useAuthStore(s => s.isAuthorized);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [hasSpun, setHasSpun] = useState<boolean>(false);
  const [phase, setPhase] = useState<WheelPhase>("spin");
  const angleRef = useRef<number>(0);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const phaseRef = useRef<WheelPhase>("spin");

  const segments = prizes.length;
  const segAngle = (Math.PI * 2) / segments;

  const drawWheel = useCallback((): void => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const size = 300, cx = size / 2, cy = size / 2, r = 120;
    ctx.clearRect(0, 0, size, size);

    // ── outer metallic ring (layered for depth) ──
    // dark base ring
    ctx.lineWidth = 14;
    ctx.strokeStyle = "#1a1408";
    ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 6.28); ctx.stroke();
    // gold mid ring
    const ringG = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ringG.addColorStop(0, "#c8a020");
    ringG.addColorStop(0.3, "#ffd740");
    ringG.addColorStop(0.5, "#e8b810");
    ringG.addColorStop(0.7, "#ffd740");
    ringG.addColorStop(1, "#a07808");
    ctx.lineWidth = 10;
    ctx.strokeStyle = ringG;
    ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 6.28); ctx.stroke();
    // highlight edge
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(255,248,220,0.35)";
    ctx.beginPath(); ctx.arc(cx, cy, r + 9, 0, Math.PI); ctx.stroke();

    // ── LED rim pegs ──
    const pegCount = 24;
    const t = performance.now() / 1000;
    for (let d = 0; d < pegCount; d++) {
      const da = (d / pegCount) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(da) * (r + 4);
      const py = cy + Math.sin(da) * (r + 4);
      const lit = (Math.floor(t * 3) + d) % 3 === 0;
      // outer glow for lit pegs
      if (lit) {
        ctx.fillStyle = "rgba(255,230,120,0.3)";
        ctx.beginPath(); ctx.arc(px, py, 5, 0, 6.28); ctx.fill();
      }
      // peg body
      ctx.fillStyle = lit ? "#ffe878" : "#8a7020";
      ctx.beginPath(); ctx.arc(px, py, 2.8, 0, 6.28); ctx.fill();
      // peg highlight
      ctx.fillStyle = lit ? "#fffde0" : "#b89828";
      ctx.beginPath(); ctx.arc(px - 0.5, py - 0.5, 1.2, 0, 6.28); ctx.fill();
    }

    // ── segments ──
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angleRef.current);
    for (let i = 0; i < segments; i++) {
      const prize = prizes[i];
      const sA = i * segAngle, eA = sA + segAngle;

      // segment fill — rich gradient from center outward
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 1, sA, eA); ctx.closePath();
      const g = ctx.createRadialGradient(0, 0, r * 0.1, 0, 0, r);
      g.addColorStop(0, prize.bg2);
      g.addColorStop(0.6, prize.bg2);
      g.addColorStop(1, prize.bg1);
      ctx.fillStyle = g;
      ctx.fill();

      // outer edge highlight — light catching the rim
      ctx.beginPath(); ctx.arc(0, 0, r - 3, sA + 0.06, eA - 0.06);
      ctx.strokeStyle = "rgba(255,240,200,0.06)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // subtle top sheen (upper half of segment)
      const sheenMid = sA + segAngle / 2;
      const sheenX = Math.cos(sheenMid) * r * 0.5;
      const sheenY = Math.sin(sheenMid) * r * 0.5;
      const sg = ctx.createRadialGradient(sheenX, sheenY, 0, sheenX, sheenY, r * 0.4);
      sg.addColorStop(0, "rgba(255,255,255,0.035)");
      sg.addColorStop(1, "transparent");
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 1, sA, eA); ctx.closePath();
      ctx.fillStyle = sg;
      ctx.fill();

      // divider lines — thin gold
      ctx.strokeStyle = "rgba(180,150,60,0.5)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(sA) * (r - 1), Math.sin(sA) * (r - 1)); ctx.stroke();

      // jackpot segment — subtle warm inner glow
      if (prize.jackpot) {
        const jg = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 0.8);
        jg.addColorStop(0, "rgba(255,200,50,0.05)");
        jg.addColorStop(1, "transparent");
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 1, sA, eA); ctx.closePath();
        ctx.fillStyle = jg;
        ctx.fill();
      }

      // ── text — positioned along radius, always horizontal ──
      ctx.save();
      const midAngle = sA + segAngle / 2;
      const textR = r * 0.58;
      const textX = Math.cos(midAngle) * textR;
      const textY = Math.sin(midAngle) * textR;
      ctx.translate(textX, textY);
      // counter-rotate to keep text horizontal despite wheel rotation
      ctx.rotate(-angleRef.current);
      ctx.fillStyle = prize.color;
      ctx.globalAlpha = 0.9;
      ctx.font = "bold 13px 'Orbitron',sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const lines = prize.label.split("\n");
      lines.forEach((ln: string, li: number) => ctx.fillText(ln, 0, (li - (lines.length - 1) / 2) * 16));
      ctx.globalAlpha = 1;
      ctx.restore();
    }
    ctx.restore();

    // inner trim ring
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(200,170,50,0.25)";
    ctx.beginPath(); ctx.arc(cx, cy, r - 1, 0, 6.28); ctx.stroke();

    // ── center hub (layered metallic) ──
    // shadow ring
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath(); ctx.arc(cx, cy + 1, 26, 0, 6.28); ctx.fill();
    // dark outer hub
    const hgOuter = ctx.createRadialGradient(cx, cy, 16, cx, cy, 26);
    hgOuter.addColorStop(0, "#4a3800");
    hgOuter.addColorStop(1, "#1a1000");
    ctx.fillStyle = hgOuter;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, 6.28); ctx.fill();
    // gold hub ring
    ctx.lineWidth = 2.5;
    const hubRingG = ctx.createLinearGradient(cx - 24, cy - 24, cx + 24, cy + 24);
    hubRingG.addColorStop(0, "#c8a020");
    hubRingG.addColorStop(0.5, "#ffd740");
    hubRingG.addColorStop(1, "#a08010");
    ctx.strokeStyle = hubRingG;
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, 6.28); ctx.stroke();
    // inner gold hub
    const hg = ctx.createRadialGradient(cx - 4, cy - 4, 0, cx, cy, 20);
    hg.addColorStop(0, "#fff0c0");
    hg.addColorStop(0.25, "#ffd740");
    hg.addColorStop(0.6, "#c89600");
    hg.addColorStop(1, "#7a5800");
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, 6.28); ctx.fill();
    // hub highlight arc
    ctx.strokeStyle = "rgba(255,248,220,0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, 16, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
    // hub text
    ctx.fillStyle = "rgba(30,20,0,0.8)";
    ctx.font = "bold 11px 'Orbitron',sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SPIN", cx, cy);

    // ── pointer (top, premium look) ──
    ctx.save();
    // pointer shadow
    ctx.fillStyle = "rgba(0,0,0,0.4)";
    ctx.beginPath();
    ctx.moveTo(cx, cy - r + 14);
    ctx.lineTo(cx - 10, cy - r - 12);
    ctx.lineTo(cx + 10, cy - r - 12);
    ctx.closePath();
    ctx.fill();
    // pointer body — gold gradient
    const pG = ctx.createLinearGradient(cx, cy - r - 14, cx, cy - r + 12);
    pG.addColorStop(0, "#ffd740");
    pG.addColorStop(0.4, "#ffe880");
    pG.addColorStop(1, "#c89600");
    ctx.fillStyle = pG;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r + 12);
    ctx.lineTo(cx - 10, cy - r - 14);
    ctx.lineTo(cx + 10, cy - r - 14);
    ctx.closePath();
    ctx.fill();
    // pointer edge
    ctx.strokeStyle = "#a07808";
    ctx.lineWidth = 1;
    ctx.stroke();
    // pointer highlight
    ctx.strokeStyle = "rgba(255,248,220,0.5)";
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r + 10);
    ctx.lineTo(cx - 7, cy - r - 10);
    ctx.stroke();
    ctx.restore();
  }, [segments, segAngle, prizes]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const size = 300;
    c.width = size * dpr; c.height = size * dpr;
    c.style.width = size + "px"; c.style.height = size + "px";
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxRef.current = ctx;

    let raf: number, running = true;
    const loop = (): void => {
      if (!running) return;
      if (phaseRef.current !== "celebrating") {
        drawWheel();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { running = false; cancelAnimationFrame(raf); };
  }, [drawWheel]);

  const doSpin = (): void => {
    if (spinning || hasSpun) return;
    setSpinning(true);
    setHasSpun(true);

    const jackpotCenter = JACKPOT_INDEX * segAngle + segAngle / 2;
    const jitter = (Math.random() - 0.5) * segAngle * 0.4;
    const fullSpins = 6 + Math.floor(Math.random() * 2);
    const targetAngle = -Math.PI / 2 - jackpotCenter - jitter + fullSpins * Math.PI * 2;

    const startAngle = angleRef.current;
    const delta = targetAngle - startAngle;
    const duration = 5500 + Math.random() * 1000;
    const t0 = performance.now();

    const ease = (t: number): number => 1 - Math.pow(1 - t, 4);

    const tick = (now: number): void => {
      const p = Math.min(1, (now - t0) / duration);
      angleRef.current = startAngle + delta * ease(p);
      if (p < 1) { requestAnimationFrame(tick); }
      else {
        phaseRef.current = "celebrating";
        setPhase("celebrating");
        setTimeout(() => { phaseRef.current = "result"; setPhase("result"); }, 2500);
      }
    };
    requestAnimationFrame(tick);
  };

  const handleContinue = (registerBonus: boolean): void => {
    onWin({ ...prizes[JACKPOT_INDEX], registerBonus });
  };

  return (
    <>
      {phase === "celebrating" && <ConfettiCanvas />}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 600, background: "rgba(1,0,8,0.92)", backdropFilter: "blur(30px)", animation: "fadeIn 0.2s ease",
      }}>
        <div onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()} style={{
          position: "relative",
          width: "min(92vw, 380px)", maxHeight: "92vh", overflow: "hidden", borderRadius: 24,
          background: "linear-gradient(170deg, rgba(28,22,52,0.98), rgba(8,4,20,0.99))",
          boxShadow: phase === "result" ? "0 0 0 1px rgba(0,230,118,0.1), 0 0 120px rgba(0,230,118,0.08), 0 50px 100px rgba(0,0,0,0.5)" : "0 0 0 1px rgba(255,210,50,0.1), 0 0 120px rgba(255,210,50,0.08), 0 50px 100px rgba(0,0,0,0.5)",
          animation: "modalPop 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}>
          <div style={{ height: 2, background: phase === "result" ? "linear-gradient(90deg, transparent 10%, rgba(0,230,118,0.5) 50%, transparent 90%)" : "linear-gradient(90deg, transparent 10%, rgba(255,210,50,0.5) 50%, transparent 90%)" }} />

          {(phase === "spin" || phase === "celebrating") ? (
            <>
              <div style={{ textAlign: "center", padding: "28px 24px 8px" }}>
                <div style={{
                  fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 900, letterSpacing: "0.03em",
                  background: "linear-gradient(135deg,#ffd740,#ffab00,#ffd740,#fff3b0)",
                  backgroundSize: "300% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  animation: "shimmer 3s linear infinite",
                }}>{title}</div>
                <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.25)", letterSpacing: "0.25em", marginTop: 8, fontWeight: 600 }}>SPIN TO START YOUR JOURNEY</div>
              </div>

              <div style={{ display: "flex", justifyContent: "center", padding: "16px 0" }}>
                <canvas ref={canvasRef} />
              </div>

              {phase === "celebrating" && !isMegaWheel && (
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  background: "rgba(1,0,8,0.6)", borderRadius: 24, zIndex: 2,
                  animation: "fadeIn 0.3s ease",
                }}>
                  <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 26, fontWeight: 900, color: "#ffd232", textShadow: "0 0 24px rgba(255,210,50,0.5)", letterSpacing: "0.05em", marginBottom: 4 }}>MAX WIN!</div>
                  <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 6, letterSpacing: "0.15em", fontWeight: 600 }}>PREPARING YOUR PRIZE...</div>
                </div>
              )}

              <div style={{ padding: "0 20px 20px" }}>
                <button onClick={doSpin} disabled={spinning || hasSpun} style={{
                  width: "100%", padding: 16, borderRadius: 16, border: "none",
                  fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.15em",
                  cursor: (spinning || hasSpun) ? "not-allowed" : "pointer",
                  background: (spinning || hasSpun) ? "rgba(255,210,50,0.06)" : "linear-gradient(135deg,#ffd232,#ffab00)",
                  color: (spinning || hasSpun) ? "rgba(255,210,50,0.4)" : "rgba(0,0,0,0.85)",
                  boxShadow: (spinning || hasSpun) ? "none" : "0 10px 40px rgba(255,210,50,0.3), 0 2px 0 rgba(255,255,255,0.2) inset",
                  transition: "all 0.3s ease",
                }}>{spinning ? "SPINNING..." : "SPIN THE WHEEL"}</button>
                <button onClick={onClose} style={{
                  width: "100%", marginTop: 8, padding: 12, borderRadius: 14,
                  border: "1px solid rgba(255,255,255,0.04)", background: "transparent",
                  fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.2)", cursor: "pointer", letterSpacing: "0.1em", fontWeight: 600,
                  opacity: spinning ? 0.3 : 1, pointerEvents: spinning ? "none" : "auto",
                  transition: "opacity 0.3s ease",
                }}>CLOSE</button>
              </div>
            </>
          ) : (
            <>
              {/* ── MISSION CLEARED header ── */}
              <div style={{ textAlign: "center", padding: "22px 20px 0" }}>
                <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 6 }}>
                  {isMegaWheel ? `${title} COMPLETE` : "You Won a Bonus!"}
                </div>
                <div style={{
                  fontFamily: "'Orbitron',sans-serif", fontSize: 22, fontWeight: 900, letterSpacing: "0.04em",
                  color: "#ffffff", lineHeight: 1.2,
                }}>{`Stage ${stageNumber} Complete`}</div>
              </div>

              {isMegaWheel ? (
                <>
                  <div style={{ display: "flex", justifyContent: "center", margin: "20px 16px 0" }}>
                    <div style={{ padding: "20px 32px", borderRadius: 20, textAlign: "center",
                      background: "linear-gradient(145deg,rgba(255,210,50,0.12),rgba(255,160,40,0.04))",
                      border: "2px solid rgba(255,210,50,0.3)",
                    }}>
                      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 36, fontWeight: 900, color: "#ffd232", lineHeight: 1.1 }}>
                        {prizes[JACKPOT_INDEX].label.replace("\n", " ")}
                      </div>
                      <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 13, fontWeight: 700, color: "rgba(255,210,50,0.55)", letterSpacing: "0.2em", marginTop: 8, textTransform: "uppercase" }}>YOUR PRIZE</div>
                      {conditionsText && <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.35)", marginTop: 6 }}>{conditionsText}</div>}
                    </div>
                  </div>

                  <div style={{ padding: "20px 16px 18px" }}>
                    <button onClick={() => handleContinue(false)} style={{
                      width: "100%", padding: 16, borderRadius: 16, border: "none",
                      fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.12em",
                      cursor: "pointer", background: "linear-gradient(135deg,#ffd232,#ffab00)", color: "rgba(0,0,0,0.85)",
                      boxShadow: "0 8px 30px rgba(255,210,50,0.3), 0 2px 0 rgba(255,255,255,0.2) inset",
                    }}>CLAIM PRIZE</button>
                  </div>
                </>
              ) : (
                <>
                  {/* ── Single clean content flow ── */}
                  <div style={{ padding: "0 20px" }}>
                    {/* Prize hero container */}
                    <div style={{
                      textAlign: "center", margin: "18px 0 10px", padding: "16px 20px",
                      borderRadius: 14, background: "rgba(0,230,118,0.04)", border: "1px solid rgba(0,230,118,0.12)",
                    }}>
                      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 30, fontWeight: 900, color: "#00e676" }}>
                        {prizes[JACKPOT_INDEX].label.replace("\n", " ")}
                      </div>
                      <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.3)", marginTop: 8 }}>Register and Verify identity to receive rewards</div>
                    </div>

                    {/* Claim timer */}
                    <div style={{ textAlign: "center", fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", margin: "0 0 18px" }}>
                      Reserved for <span style={{ color: "#ffa028", fontWeight: 700 }}>{countdownStr}</span> — create an account to claim
                    </div>

                    {/* Timeline */}
                    {journeySteps && journeySteps.length > 0 && (
                      <div style={{ position: "relative", marginLeft: 20, margin: "-14px 0 4px 20px" }}>
                        <div style={{ position: "absolute", left: 0, top: 25, bottom: 16, width: 2, background: "rgba(255,255,255,0.06)", borderRadius: 1, zIndex: 0 }} />
                        {journeySteps.map((step, idx) => {
                          const isActive = idx === 0;
                          const dotSize = isActive ? 12 : 6;
                          const dotColor = isActive ? "#ffd232" : "#555";
                          return (
                            <div key={idx} style={{
                              display: "flex", alignItems: "center", gap: 12, padding: "8px 0 8px 20px", position: "relative",
                            }}>
                              <div style={{
                                position: "absolute", left: 1 - dotSize / 2, top: "50%", transform: "translateY(-50%)",
                                width: dotSize, height: dotSize, borderRadius: "50%",
                                background: dotColor, zIndex: 2,
                                boxShadow: isActive ? "0 0 8px rgba(255,210,50,0.5)" : "none",
                              }} />
                              <div style={{ flex: 1 }}>
                                <div style={{
                                  fontFamily: "'Exo 2',sans-serif", fontSize: 16,
                                  fontWeight: isActive ? 600 : 400,
                                  color: isActive ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                                }}>{step.name}</div>
                              </div>
                              <span style={{
                                fontFamily: "'Exo 2',sans-serif", fontSize: 15, fontWeight: 600, whiteSpace: "nowrap",
                                color: isActive ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)",
                              }}>{step.reward}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* ── CTA ── */}
                  <div style={{ padding: "16px 20px 18px" }}>
                    <button onClick={() => handleContinue(true)} style={{
                      width: "100%", padding: 15, borderRadius: 14, border: "none",
                      fontFamily: "'Orbitron',sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: "0.1em",
                      cursor: "pointer", background: "linear-gradient(135deg,#ffd232,#ffab00)", color: "rgba(0,0,0,0.85)",
                      boxShadow: "0 6px 24px rgba(255,210,50,0.25), 0 2px 0 rgba(255,255,255,0.2) inset",
                      position: "relative", overflow: "hidden",
                    }}>
                      {isAuthorized ? "CONTINUE" : "CREATE ACCOUNT"}
                      <div style={{
                        position: "absolute", top: 0, width: "40%", height: "100%",
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                        animation: "ctaShine 2.5s ease-in-out infinite",
                        pointerEvents: "none",
                      }} />
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
