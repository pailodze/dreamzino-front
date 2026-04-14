"use client";

import { useRef, useEffect, type ReactElement } from "react";
import type { ConfettiParticle } from "../types/cosmic-casino.types";

export default function ConfettiCanvas(): ReactElement {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const W = window.innerWidth, H = window.innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    c.style.width = W + "px"; c.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#ffd232","#ffab00","#ffa028","#ff3278","#b464ff","#00e5ff","#00e676","#fff","#fff8dc"];
    const P: ConfettiParticle[] = [];

    for (let i = 0; i < 50; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 4 + Math.random() * 10;
      P.push({ x: W/2, y: H/2, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp - 5,
        sz: 4+Math.random()*8, col: colors[~~(Math.random()*colors.length)],
        rot: Math.random()*6.28, rs: (Math.random()-0.5)*0.3, t:"c",
        life: 1, d: 0.008+Math.random()*0.01, sh: Math.random()>0.4?"r":"o" });
    }
    for (let i = 0; i < 15; i++) {
      P.push({ x: Math.random()*W, y: -30-Math.random()*200,
        vx: (Math.random()-0.5)*2, vy: 2+Math.random()*4,
        sz: 8+Math.random()*5, t:"coin", life: 1, d: 0.005+Math.random()*0.006,
        col: "#ffd232", wb: Math.random()*6.28, ws: 0.05+Math.random()*0.08 });
    }

    let raf: number, frame = 0;
    const draw = (): void => {
      ctx.clearRect(0,0,W,H);
      frame++;
      let alive = 0;
      for (const p of P) {
        if (p.life <= 0) continue;
        alive++;
        p.life -= p.d; p.x += p.vx; p.vy += 0.12; p.y += p.vy; p.vx *= 0.99;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life*1.5));

        if (p.t === "c") {
          p.rot = (p.rot ?? 0) + (p.rs ?? 0);
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot ?? 0);
          ctx.fillStyle = p.col;
          if (p.sh==="r") ctx.fillRect(-p.sz/2,-p.sz/4,p.sz,p.sz/2);
          else { ctx.beginPath(); ctx.arc(0,0,p.sz/2,0,6.28); ctx.fill(); }
          ctx.restore();
        } else if (p.t === "coin") {
          p.wb = (p.wb ?? 0) + (p.ws ?? 0);
          ctx.save();
          ctx.translate(p.x+Math.sin(p.wb ?? 0)*3, p.y);
          ctx.scale(Math.cos((p.wb ?? 0)*2)*0.3+0.7, 1);
          const cg = ctx.createRadialGradient(0,0,0,0,0,p.sz);
          cg.addColorStop(0,"#fff8dc"); cg.addColorStop(0.3,p.col); cg.addColorStop(1,"#a06800");
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(0,0,p.sz,0,6.28); ctx.fill();
          ctx.fillStyle = "#a06800"; ctx.font = `bold ${p.sz*0.8}px serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$",0,1);
          ctx.restore();
        } else if (p.t === "s") {
          ctx.fillStyle = p.col;
          ctx.beginPath(); ctx.arc(p.x,p.y,p.sz*p.life,0,6.28); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (frame < 6) { ctx.fillStyle = `rgba(255,210,50,${0.12*(1-frame/6)})`; ctx.fillRect(0,0,W,H); }
      if (alive > 0) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} style={{ position:"fixed", top:0, left:0, width:"100%", height:"100%", zIndex:650, pointerEvents:"none" }} />;
}
