"use client";

import { useState, useRef, type ReactElement, type ChangeEvent, type KeyboardEvent } from "react";
import ModalWrapper from "./ModalWrapper";

interface Props {
  onDone: () => void;
  onClose: () => void;
}

export default function PhoneModal({ onDone, onClose }: Props): ReactElement {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [phoneStep, setPhoneStep] = useState<number>(0);
  const [phoneOtp, setPhoneOtp] = useState<string[]>(["", "", "", ""]);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  return (
    <ModalWrapper onClose={onClose} accentColor="#ff3278" bgGradientMid="#200818">
      <div style={{ padding: "30px 24px", textAlign: "center" }}>
        <div style={{ marginBottom: 16 }}>
          <svg width="56" height="56" viewBox="0 0 40 40" fill="none">
            <rect x="12" y="4" width="16" height="32" rx="4" stroke="#ff3278" strokeWidth="2" fill="none" />
            <line x1="17" y1="30" x2="23" y2="30" stroke="#ff3278" strokeWidth="1.5" />
            <circle cx="20" cy="30" r="1.5" fill="#ff3278" />
          </svg>
        </div>
        <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#fff", marginBottom: 8 }}>PHONE VERIFICATION</div>
        <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 24, lineHeight: 1.5 }}>{phoneStep === 0 ? "Enter your phone number to receive a verification code." : "Enter the 4-digit code sent to your phone."}</div>
        {phoneStep === 0 ? (
          <>
            <div style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 16, textAlign: "left", background: "rgba(255,50,120,0.04)", border: "1px solid rgba(255,50,120,0.1)" }}>
              <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", marginBottom: 8 }}>ENTER PHONE NUMBER</div>
              <input type="tel" placeholder="+1 (555) 123-4567" value={phoneNumber} onChange={(e: ChangeEvent<HTMLInputElement>) => setPhoneNumber(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, boxSizing: "border-box", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,50,120,0.2)", fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 700, color: "#ff3278", outline: "none", letterSpacing: "0.05em" }} />
            </div>
            <button onClick={() => { if (phoneNumber.length >= 6) setPhoneStep(1); }} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: phoneNumber.length >= 6 ? "pointer" : "not-allowed", fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em", color: "#fff", opacity: phoneNumber.length >= 6 ? 1 : 0.4, background: "linear-gradient(135deg, #ff3278, #ff5e9e)", boxShadow: "0 8px 30px rgba(255,50,120,0.25), 0 2px 0 rgba(255,255,255,0.1) inset" }}>SEND CODE</button>
          </>
        ) : (
          <>
            <div style={{ padding: "14px 16px", borderRadius: 14, marginBottom: 12, textAlign: "left", background: "rgba(255,50,120,0.04)", border: "1px solid rgba(255,50,120,0.1)" }}>
              <div style={{ fontFamily: "'Exo 2',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.15em", marginBottom: 8 }}>VERIFICATION CODE</div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                {[0,1,2,3].map((idx: number) => (
                  <input key={idx} ref={(el: HTMLInputElement | null) => { otpRefs.current[idx] = el; }} type="text" inputMode="numeric" maxLength={1}
                    value={phoneOtp[idx]}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 1);
                      setPhoneOtp(prev => { const n = [...prev]; n[idx] = v; return n; });
                      if (v && idx < 3 && otpRefs.current[idx + 1]) otpRefs.current[idx + 1]!.focus();
                    }}
                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                      if (e.key === "Backspace" && !phoneOtp[idx] && idx > 0 && otpRefs.current[idx - 1]) otpRefs.current[idx - 1]!.focus();
                    }}
                    style={{ width: 48, height: 52, textAlign: "center", borderRadius: 10, background: "rgba(0,0,0,0.3)", border: phoneOtp[idx] ? "1.5px solid rgba(255,50,120,0.5)" : "1px solid rgba(255,50,120,0.2)", fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 900, color: "#ff3278", outline: "none", transition: "border 0.2s ease" }} />
                ))}
              </div>
            </div>
            <div style={{ padding: "10px", borderRadius: 12, marginBottom: 16, background: "rgba(0,230,118,0.05)", border: "1px solid rgba(0,230,118,0.12)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 12, fontWeight: 800, color: "#00e676" }}>REWARD: 100% CASHBACK</span>
            </div>
            <button onClick={() => { if (phoneOtp.every((d: string) => d)) onDone(); }} style={{ width: "100%", padding: "16px", borderRadius: 16, border: "none", cursor: phoneOtp.every((d: string) => d) ? "pointer" : "not-allowed", fontFamily: "'Orbitron',sans-serif", fontSize: 14, fontWeight: 900, letterSpacing: "0.08em", color: "#fff", opacity: phoneOtp.every((d: string) => d) ? 1 : 0.4, background: "linear-gradient(135deg, #ff3278, #ff5e9e)", boxShadow: "0 8px 30px rgba(255,50,120,0.25), 0 2px 0 rgba(255,255,255,0.1) inset" }}>VERIFY PHONE</button>
          </>
        )}
        <button onClick={onClose} style={{ width: "100%", padding: "12px", marginTop: 10, borderRadius: 12, border: "none", cursor: "pointer", background: "transparent", fontFamily: "'Exo 2',sans-serif", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.2)" }}>Close</button>
      </div>
    </ModalWrapper>
  );
}
