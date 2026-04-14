"use client";

import { useRef, useEffect, type ReactElement } from "react";
import type { SceneCanvasProps, SceneState, AnimColor, Star, DustParticle, NodePosition } from "../types/cosmic-casino.types";
import { getSides, NODE_GAP, PAD_TOP, islandImages, allIslandsReady, ISLAND_MAP as DEFAULT_ISLAND_MAP } from "../constants/cosmic-casino.constants";

export default function SceneCanvas({ scrollElRef, width, height, onNodePositions, levels, islandElsRef, completingId, completingStartRef, allComplete, islandMap, backgroundGradient }: SceneCanvasProps): ReactElement {
  const ISLAND_MAP = islandMap || DEFAULT_ISLAND_MAP;
  const SIDES = getSides(levels.length);
  const ref = useRef<HTMLCanvasElement | null>(null);
  const state = useRef<SceneState & { dpr: number; bgCache: CanvasGradient | null; bgW: number; bgH: number }>({ stars: null, dust: null, t: 0, imgReady: false, dpr: 1, bgCache: null, bgW: 0, bgH: 0 });
  const propsRef = useRef<{ width: number; height: number; levels: typeof levels; completingId: number | null; allComplete: boolean; islandMap: Record<number, string>; sides: number[]; bgGradient?: string[] }>({ width, height, levels, completingId, allComplete, islandMap: ISLAND_MAP, sides: SIDES, bgGradient: backgroundGradient });
  propsRef.current = { width, height, levels, completingId, allComplete, islandMap: ISLAND_MAP, sides: SIDES, bgGradient: backgroundGradient };
  const animColors = useRef<AnimColor[]>(levels.map((lv) => ({
    r: lv.r, g: lv.g, b: lv.b,
    alpha: lv.unlocked ? 1 : 0.35,
  })));

  useEffect(() => {
    state.current.dpr = window.devicePixelRatio || 1;
    state.current.stars = Array.from({ length: 120 }, (): Star => ({
      x: Math.random(), y: Math.random(),
      r: 0.3 + Math.random() * 1.2,
      a: 0.1 + Math.random() * 0.5,
      p: Math.random() * 6.28,
      s: 0.003 + Math.random() * 0.01,
    }));
    state.current.dust = Array.from({ length: 20 }, (): DustParticle => ({
      x: Math.random(), y: Math.random(),
      r: 1 + Math.random() * 2.5,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: (Math.random() - 0.5) * 0.00006,
      a: 0.04 + Math.random() * 0.08,
      p: Math.random() * 6.28,
      col: levels[Math.floor(Math.random() * levels.length)],
    }));
    if (allIslandsReady) state.current.imgReady = true;
    else {
      const check = setInterval(() => { if (allIslandsReady) { state.current.imgReady = true; clearInterval(check); } }, 100);
    }
  }, []);

  useEffect(() => {
    const c = ref.current;
    if (!c || !state.current.stars) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf: number;
    // cache scrollY via passive listener to avoid forced reflow in rAF
    let cachedScrollY = scrollElRef.current ? scrollElRef.current.scrollTop : 0;
    const onScroll = (): void => { cachedScrollY = scrollElRef.current ? scrollElRef.current.scrollTop : 0; };
    const scrollEl = scrollElRef.current;
    if (scrollEl) scrollEl.addEventListener("scroll", onScroll, { passive: true });
    const draw = (): void => {
      const { width, height, levels, completingId: cId, allComplete: allDone, islandMap: ISLAND_MAP, sides: SIDES } = propsRef.current;
      const cStart = completingStartRef?.current;
      const cElapsed = cId != null && cStart ? (performance.now() - cStart) / 1000 : 0;
      const scrollY = cachedScrollY;
      const dpr = state.current.dpr;
      const newW = width * dpr, newH = height * dpr;
      if (c.width !== newW || c.height !== newH) {
        c.width = newW; c.height = newH;
        state.current.bgCache = null;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.current.t += 0.014;
      const t = state.current.t;

      const lerpSpeed = 0.04;
      for (let i = 0; i < levels.length; i++) {
        const lv = levels[i];
        const ac = animColors.current[i];
        const tR = lv.r;
        const tG = lv.g;
        const tB = lv.b;
        const isSpring = !!propsRef.current.bgGradient;
        const tA = lv.unlocked ? 1 : (isSpring ? 0.55 : 0.35);
        ac.r += (tR - ac.r) * lerpSpeed;
        ac.g += (tG - ac.g) * lerpSpeed;
        ac.b += (tB - ac.b) * lerpSpeed;
        ac.alpha += (tA - ac.alpha) * lerpSpeed;
      }

      ctx.clearRect(0, 0, width, height);

      // BACKGROUND GRADIENT (rebuilt when size or colors change)
      const curBg = propsRef.current.bgGradient;
      const bgKey = (curBg || []).join(",") + `|${width}|${height}`;
      if (!state.current.bgCache || (state.current as any).bgKey !== bgKey) {
        let bg: CanvasGradient;
        if (curBg && curBg.length >= 4) {
          // Spring: linear gradient top-to-bottom
          bg = ctx.createLinearGradient(0, 0, 0, height);
          bg.addColorStop(0, curBg[0]);
          bg.addColorStop(0.25, curBg[1]);
          bg.addColorStop(0.5, curBg[2]);
          bg.addColorStop(0.75, curBg[3]);
          bg.addColorStop(1, curBg[4] || curBg[3]);
        } else {
          // Dark cosmic: radial gradient
          bg = ctx.createRadialGradient(width * 0.5, height * 0.25, 0, width * 0.5, height * 0.5, height * 0.9);
          bg.addColorStop(0, "#140838"); bg.addColorStop(0.35, "#0b0525");
          bg.addColorStop(0.65, "#06031a"); bg.addColorStop(1, "#010010");
        }
        state.current.bgCache = bg;
        state.current.bgW = width; state.current.bgH = height;
        (state.current as any).bgKey = bgKey;
      }
      ctx.fillStyle = state.current.bgCache;
      ctx.fillRect(0, 0, width, height);

      // NEBULA / CLOUDS
      const isSpr = !!propsRef.current.bgGradient;
      const nebOff = scrollY * 0.03;
      if (!isSpr) {
        const drawNeb = (fx: number, fy: number, fr: number, cr: number, cg: number, cb: number, ca: number): void => {
          const nx = width * fx, ny = height * fy - nebOff;
          const nr = fr * Math.min(width, height);
          const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
          ng.addColorStop(0, `rgba(${cr},${cg},${cb},${ca})`); ng.addColorStop(1, "transparent");
          ctx.fillStyle = ng;
          ctx.beginPath(); ctx.arc(nx, ny, nr, 0, 6.28); ctx.fill();
        };
        drawNeb(0.25, 0.2, 0.35, 60, 20, 140, 0.08);
        drawNeb(0.78, 0.6, 0.28, 0, 60, 150, 0.06);
      } else {
        // Spring: soft white clouds
        const drawCloud = (fx: number, fy: number, fr: number, ca: number): void => {
          const nx = width * fx, ny = height * fy - nebOff * 0.3;
          const nr = fr * Math.min(width, height);
          const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
          ng.addColorStop(0, `rgba(255,255,255,${ca})`); ng.addColorStop(1, "transparent");
          ctx.fillStyle = ng;
          ctx.beginPath(); ctx.arc(nx, ny, nr, 0, 6.28); ctx.fill();
        };
        drawCloud(0.15, 0.3, 0.25, 0.08);
        drawCloud(0.8, 0.5, 0.2, 0.06);
        drawCloud(0.5, 0.75, 0.3, 0.05);
      }

      // STARS (dimmer for spring)
      for (const s of state.current.stars!) {
        s.p += s.s;
        const sx = s.x * width, sy = s.y * height;
        const al = s.a * (0.35 + 0.65 * Math.sin(s.p)) * (isSpr ? 0.3 : 1);
        ctx.fillStyle = isSpr ? `rgba(255,255,255,${al})` : `rgba(190,200,255,${al})`;
        ctx.beginPath(); ctx.arc(sx, sy, s.r, 0, 6.28); ctx.fill();
      }

      // DUST / SAKURA PETALS
      for (const d of state.current.dust!) {
        d.x += d.vx; d.y += d.vy; d.p += (isSpr ? 0.012 : 0.008);
        if (d.x < -0.05) d.x = 1.05; if (d.x > 1.05) d.x = -0.05;
        if (d.y < -0.05) d.y = 1.05; if (d.y > 1.05) d.y = -0.05;
        const dx = d.x * width, dy = d.y * height - scrollY * 0.015;
        const da = (isSpr ? d.a * 2 : d.a) * (0.4 + 0.6 * Math.sin(d.p));
        if (isSpr) {
          const petalColors = ["rgba(255,182,193,", "rgba(255,200,210,", "rgba(255,220,230,", "rgba(255,255,255,"];
          ctx.fillStyle = petalColors[Math.floor(d.r) % petalColors.length] + da + ")";
        } else {
          ctx.fillStyle = `rgba(${d.col.r},${d.col.g},${d.col.b},${da})`;
        }
        ctx.beginPath(); ctx.arc(dx, dy, d.r, 0, 6.28); ctx.fill();
      }

      // ENERGY BEAMS between nodes
      const nodeScreenPos: NodePosition[] = [];
      for (let i = 0; i < levels.length; i++) {
        const nx = SIDES[i] * width;
        const ny = PAD_TOP + i * NODE_GAP - scrollY + 100;
        nodeScreenPos.push({ x: nx, y: ny });
      }

      for (let i = 0; i < levels.length - 1; i++) {
        const a = nodeScreenPos[i], b = nodeScreenPos[i + 1];
        // skip beams entirely off-screen
        const beamTop = Math.min(a.y, b.y) - 30, beamBot = Math.max(a.y, b.y) + 60;
        if (beamBot < 0 || beamTop > height) continue;
        const ac = animColors.current[i];
        const lr = Math.round(ac.r), lg = Math.round(ac.g), lb = Math.round(ac.b);
        const mx = (a.x + b.x) / 2 + (a.x < b.x ? -50 : 50);
        const my = (a.y + b.y) / 2;

        if (isSpr) {
          // Spring: glowing white/cyan solid path
          ctx.setLineDash([]);
          ctx.strokeStyle = "rgba(180,220,255,0.15)";
          ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y + 55); ctx.quadraticCurveTo(mx, my, b.x, b.y - 25);
          ctx.stroke();
          ctx.strokeStyle = "rgba(255,255,255,0.25)";
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y + 55); ctx.quadraticCurveTo(mx, my, b.x, b.y - 25);
          ctx.stroke();
          // traveling orb — white/cyan glow
          const prog = ((t * 0.15 + i * 0.25) % 1);
          const ot = 1 - prog;
          const ox = (1 - ot) * (1 - ot) * a.x + 2 * (1 - ot) * ot * mx + ot * ot * b.x;
          const oy = (1 - ot) * (1 - ot) * (a.y + 55) + 2 * (1 - ot) * ot * my + ot * ot * (b.y - 25);
          ctx.fillStyle = "rgba(180,220,255,0.5)";
          ctx.beginPath(); ctx.arc(ox, oy, 5, 0, 6.28); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          ctx.beginPath(); ctx.arc(ox, oy, 2.5, 0, 6.28); ctx.fill();
        } else {
          // Dark: dashed beam
          ctx.setLineDash([5, 6]);
          ctx.lineDashOffset = -t * 40;
          ctx.strokeStyle = `rgba(${lr},${lg},${lb},0.25)`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y + 55); ctx.quadraticCurveTo(mx, my, b.x, b.y - 25);
          ctx.stroke();
          ctx.setLineDash([]);
          // traveling orb
          const prog = ((t * 0.15 + i * 0.25) % 1);
          const ot = 1 - prog;
          const ox = (1 - ot) * (1 - ot) * a.x + 2 * (1 - ot) * ot * mx + ot * ot * b.x;
          const oy = (1 - ot) * (1 - ot) * (a.y + 55) + 2 * (1 - ot) * ot * my + ot * ot * (b.y - 25);
          ctx.fillStyle = `rgba(${lr},${lg},${lb},0.45)`;
          ctx.beginPath(); ctx.arc(ox, oy, 4, 0, 6.28); ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.8)";
          ctx.beginPath(); ctx.arc(ox, oy, 1.8, 0, 6.28); ctx.fill();
        }
      }

      const hash = (a: number, b: number): number => { let h = (a * 2654435761 + b * 40503) & 0xFFFF; return (h / 0xFFFF); };

      // NODES: ROCK + PORTAL
      const labelPos: NodePosition[] = [];
      for (let i = 0; i < levels.length; i++) {
        const ac = animColors.current[i];
        const lv = { ...levels[i], r: Math.round(ac.r), g: Math.round(ac.g), b: Math.round(ac.b) };
        const cx = nodeScreenPos[i].x;
        const baseLevitate = Math.sin(t * 1.5 + i * 1.7) * 4.5;
        const completeBounce = (cId === lv.id && cElapsed > 0 && cElapsed < 2) ? Math.sin(cElapsed * 8) * (1 - cElapsed / 2) * 12 : 0;
        const levitate = baseLevitate + completeBounce;
        const cy = nodeScreenPos[i].y + levitate;
        if (islandElsRef?.current?.[i]) {
          islandElsRef.current[i]!.style.transform = `translateY(${levitate}px)`;
        }
        const jp = i === 0; // first in array = last island (reversed order)
        const sc = jp ? 1.25 : 1.0;
        const seed = lv.id;

        // viewport culling
        const margin = 200 * sc;
        const isOnScreen = cy > -margin && cy < height + margin;

        ctx.save();
        ctx.globalAlpha = ac.alpha;

        if (!isOnScreen) {
          const rw = 95 * sc, depth = 50 * sc, ry = cy + 28 * sc;
          ctx.restore();
          labelPos.push({ x: cx, y: ry + depth + 22 * sc, id: lv.id });
          continue;
        }

        // AMBIENT GLOW (flat fill)
        ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.04)`;
        ctx.beginPath(); ctx.arc(cx, cy + 10, 100 * sc, 0, 6.28); ctx.fill();

        // ROCK ISLAND (PNG image)
        const rw = 95 * sc, rh = 36 * sc;
        const depth = 50 * sc;
        const ry = cy + 28 * sc;

        // ground shadow (flat fill)
        ctx.fillStyle = "rgba(0,0,0,0.15)";
        ctx.beginPath(); ctx.ellipse(cx, ry + depth + 16, rw * 0.9, 14 * sc, 0, 0, 6.28); ctx.fill();

        // draw island PNG
        if (state.current.imgReady) {
          const imgKey = ISLAND_MAP[lv.id] || "Islandio";
          const img = islandImages[imgKey];
          if (img && img.complete) {
            const imgW = 220 * sc;
            const imgH = imgW * (img.naturalHeight / img.naturalWidth);
            const imgX = cx - imgW / 2;
            const imgY = ry - imgH * 0.45;
            ctx.drawImage(img, imgX, imgY, imgW, imgH);
            // white glow-up overlay during completion
            if (cId === lv.id && cElapsed > 0.2 && cElapsed < 1.7) {
              const ge = cElapsed - 0.2;
              const glowA = ge < 0.3 ? ge / 0.3 : (1 - (ge - 0.3) / 1.2);
              ctx.globalCompositeOperation = "lighter";
              ctx.globalAlpha = glowA * 0.5;
              ctx.drawImage(img, imgX, imgY, imgW, imgH);
              ctx.globalCompositeOperation = "source-over";
              ctx.globalAlpha = ac.alpha;
            }

          }
        }

        // CRYSTAL FORMATIONS (2, flat fill)
        const crystals = [
          { a: -0.5, h: 22, w: 4.5, off: 0 },
          { a: 0.6, h: 18, w: 4, off: 2 },
        ];
        for (const cr of crystals) {
          const baseX = cx + Math.cos(cr.a) * rw * 0.85;
          const baseY = ry + Math.sin(cr.a) * rh * 0.85;
          const ch = cr.h * sc;
          const cw2 = cr.w * sc;
          const sway = Math.sin(t * 0.6 + cr.off * 1.5) * 1.5;
          ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.3)`;
          ctx.beginPath();
          ctx.moveTo(baseX - cw2, baseY);
          ctx.lineTo(baseX + sway, baseY - ch);
          ctx.lineTo(baseX + cw2, baseY);
          ctx.closePath(); ctx.fill();
        }

        // DEBRIS (3, flat fill, no gems)
        const drawDebris = (dx: number, dy: number, sz: number, rot: number): void => {
          const floatY = Math.sin(t * 0.6 + dx * 0.3) * 4;
          ctx.save();
          ctx.translate(cx + dx * sc, ry + (dy + floatY) * sc);
          ctx.rotate(rot + t * 0.12);
          ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.25)`;
          ctx.beginPath();
          ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.6, 0); ctx.lineTo(0, sz * 0.7); ctx.lineTo(-sz * 0.6, 0);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        };
        drawDebris(-rw / sc - 10, 10, 5, 0.4);
        drawDebris(rw / sc + 8, 8, 4.5, -0.3);
        drawDebris(-rw / sc - 3, 30, 4, 0.9);

        // FOG/MIST (2, flat fill)
        for (let fog = 0; fog < 2; fog++) {
          const fAngle = (fog / 2) * 6.28 + t * 0.08 + seed;
          const fDist = rw * (0.7 + 0.25 * Math.sin(t * 0.3 + fog * 2));
          const fx = cx + Math.cos(fAngle) * fDist;
          const fy = ry + depth * 0.6 + Math.sin(fAngle) * rh * 0.4;
          const fSize = 25 * sc;
          ctx.fillStyle = `rgba(${lv.r * 0.3 + 40 | 0},${lv.g * 0.3 + 40 | 0},${lv.b * 0.3 + 40 | 0},0.02)`;
          ctx.beginPath(); ctx.arc(fx, fy, fSize, 0, 6.28); ctx.fill();
        }

        // PORTAL
        const portalY = cy - 28 * sc;
        const portalRx = 52 * sc;
        const portalRy = 28 * sc;

        // outer bloom (2 layers, flat fill)
        for (let bl = 0; bl < 2; bl++) {
          const bsc = 1.5 + bl * 0.6;
          const ba = (0.06 - bl * 0.02) * (0.7 + 0.3 * Math.sin(t * 1.3 + bl));
          ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},${ba})`;
          ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx * bsc, portalRy * bsc, 0, 0, 6.28); ctx.fill();
        }

        // accretion rings (3)
        for (let ring = 0; ring < 3; ring++) {
          const ringR = portalRx * (0.4 + ring * 0.2);
          const ringRy2 = portalRy * (0.4 + ring * 0.2);
          const ringA = (0.05 - ring * 0.012) * (0.6 + 0.4 * Math.sin(t * 1.5 + ring * 1.2));
          ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},${ringA})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.ellipse(cx, portalY, ringR, ringRy2, 0, 0, 6.28); ctx.stroke();
        }

        // vortex swirl arms (2 layers, 20 segments)
        for (let layer = 0; layer < 2; layer++) {
          const arms = 4 + layer * 2;
          const maxDist = portalRx * (0.9 - layer * 0.12);
          const spin = t * (1.2 + layer * 0.5) * (layer % 2 === 0 ? 1 : -1);
          const alp = (0.18 - layer * 0.04) * (0.5 + 0.5 * Math.sin(t * 0.8 + layer));

          ctx.save();
          ctx.translate(cx, portalY);
          ctx.rotate(spin);
          for (let a = 0; a < arms; a++) {
            const angle = (a / arms) * Math.PI * 2;
            ctx.save(); ctx.rotate(angle);
            ctx.beginPath();
            for (let s = 0; s < 20; s++) {
              const frac = s / 20;
              const dist = frac * maxDist;
              const twist = frac * 3 + Math.sin(frac * 4.5 + t * 1.6) * 0.35;
              const px = Math.cos(twist) * dist;
              const py = Math.sin(twist) * dist * (portalRy / portalRx);
              if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},${alp})`;
            ctx.lineWidth = (2 - layer * 0.3) * sc;
            ctx.stroke();
            ctx.restore();
          }
          ctx.restore();
        }

        // dark vortex core (flat fill)
        ctx.fillStyle = `rgba(${lv.r * 0.15 | 0},${lv.g * 0.15 | 0},${lv.b * 0.15 | 0},0.7)`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx * 0.45, portalRy * 0.45, 0, 0, 6.28); ctx.fill();

        // distortion ripple
        const ripR = portalRx * (0.52 + 0.03 * Math.sin(t * 3));
        const ripRy2 = portalRy * (0.52 + 0.03 * Math.sin(t * 3));
        ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},${0.15 + 0.08 * Math.sin(t * 2.5)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(cx, portalY, ripR, ripRy2, 0, 0, 6.28); ctx.stroke();

        // inner glow pulse (1 layer, flat fill)
        const pulseF = 0.25 + 0.05 * Math.sin(t * 2);
        ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.3)`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx * pulseF, portalRy * pulseF, 0, 0, 6.28); ctx.fill();

        // TORUS RING (no shadowBlur, reduced strokes)
        ctx.lineWidth = 5 * sc;
        ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},0.9)`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx, portalRy, 0, 0, 6.28); ctx.stroke();
        ctx.lineWidth = 1.5 * sc;
        ctx.strokeStyle = `rgba(${Math.min(255, lv.r + 70)},${Math.min(255, lv.g + 70)},${Math.min(255, lv.b + 70)},0.3)`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx - 3 * sc, portalRy - 2 * sc, 0, 0, 6.28); ctx.stroke();

        // highlight arc (1)
        const hlBase = t * 0.3;
        ctx.lineWidth = 3 * sc;
        ctx.strokeStyle = `rgba(255,255,255,${0.25 + 0.1 * Math.sin(t * 0.5)})`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx, portalRy, 0, hlBase - 0.6, hlBase + 0.7); ctx.stroke();

        // inner dashed ring (1)
        ctx.setLineDash([6 * sc, 8 * sc]);
        ctx.lineDashOffset = -t * 30;
        ctx.lineWidth = 1 * sc;
        ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},0.18)`;
        ctx.beginPath(); ctx.ellipse(cx, portalY, portalRx * 0.65, portalRy * 0.65, 0, 0, 6.28); ctx.stroke();
        ctx.setLineDash([]);

        // orbiting particles (no trails, no gradients)
        const orbCount = jp ? 5 : 3;
        for (let o = 0; o < orbCount; o++) {
          const oa = t * (0.55 + o * 0.15) + (o / orbCount) * 6.28;
          const ox = cx + Math.cos(oa) * portalRx;
          const oy = portalY + Math.sin(oa) * portalRy;
          const opulse = 0.4 + 0.6 * Math.sin(t * 2.2 + o * 1.5);
          ctx.fillStyle = `rgba(255,255,255,${0.7 * opulse})`;
          ctx.beginPath(); ctx.arc(ox, oy, 2, 0, 6.28); ctx.fill();
        }

        // jackpot effects (12 rays)
        if (jp) {
          for (let r2 = 0; r2 < 12; r2++) {
            const ra = (r2 / 12) * 6.28 + t * 0.2;
            const ral = 0.04 + 0.08 * Math.sin(t * 1.8 + r2 * 0.8);
            ctx.strokeStyle = `rgba(${lv.r},${lv.g},${lv.b},${ral})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ra) * portalRx * 1.05, portalY + Math.sin(ra) * portalRy * 1.05);
            ctx.lineTo(cx + Math.cos(ra) * portalRx * 1.4, portalY + Math.sin(ra) * portalRy * 1.4);
            ctx.stroke();
          }
        }

        // light cone (flat fill)
        ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.04)`;
        ctx.beginPath();
        ctx.moveTo(cx - portalRx * 0.3, portalY + portalRy);
        ctx.lineTo(cx + portalRx * 0.3, portalY + portalRy);
        ctx.lineTo(cx + portalRx * 0.8, ry - rh * 0.2);
        ctx.lineTo(cx - portalRx * 0.8, ry - rh * 0.2);
        ctx.closePath(); ctx.fill();

        // ambient floating particles (3)
        for (let ap = 0; ap < 3; ap++) {
          const aAngle = t * (0.25 + ap * 0.12) + (ap / 3) * 6.28;
          const aRad = (65 + 35 * Math.sin(t * 0.4 + ap * 2)) * sc;
          const ax = cx + Math.cos(aAngle) * aRad;
          const ay = cy + Math.sin(aAngle * 0.6 + ap) * aRad * 0.35;
          ctx.fillStyle = `rgba(${lv.r},${lv.g},${lv.b},0.08)`;
          ctx.beginPath(); ctx.arc(ax, ay, 1.2, 0, 6.28); ctx.fill();
        }

        // COMPLETION ANIMATION
        if (cId === lv.id && cElapsed > 0 && cElapsed < 2.5) {
          const ce = cElapsed;

          if (ce < 1.2) {
            const burstP = ce / 1.2;
            const burstR = portalRx * (1 + burstP * 4);
            ctx.strokeStyle = `rgba(0,230,118,${(1 - burstP) * 0.6})`;
            ctx.lineWidth = 3 * (1 - burstP) + 0.5;
            ctx.beginPath(); ctx.arc(cx, portalY, burstR, 0, 6.28); ctx.stroke();
            // inner flash (flat fill)
            if (ce < 0.3) {
              ctx.fillStyle = `rgba(255,255,255,${(1 - ce / 0.3) * 0.3})`;
              ctx.beginPath(); ctx.arc(cx, portalY, portalRx * 1.5, 0, 6.28); ctx.fill();
            }
          }

          // explosion particles (10)
          if (ce < 1.8) {
            for (let ep = 0; ep < 10; ep++) {
              const eAngle = (ep / 10) * 6.28 + lv.id * 1.3;
              const eP = Math.min(1, ce / 1.5);
              const eDist = (60 + 40 * Math.sin(ep * 2.7)) * eP * (1 - eP * 0.4);
              const ex = cx + Math.cos(eAngle) * eDist;
              const ey = portalY + Math.sin(eAngle) * eDist * 0.6;
              ctx.fillStyle = ep % 3 === 0 ? `rgba(255,255,255,${(1 - eP) * 0.8})` : `rgba(0,230,118,${(1 - eP) * 0.8})`;
              ctx.beginPath(); ctx.arc(ex, ey, (1 - eP) * 3 + 0.5, 0, 6.28); ctx.fill();
            }
          }

          // green sparkles (6)
          if (ce > 0.2 && ce < 2.0) {
            const sparkP = (ce - 0.2) / 1.8;
            for (let sp = 0; sp < 6; sp++) {
              const sAngle = sp * 1.05 + ce * 2;
              const sRise = sparkP * 80 * (0.5 + 0.5 * Math.sin(sp * 1.7));
              ctx.fillStyle = `rgba(0,230,118,${(1 - sparkP) * 0.7})`;
              ctx.beginPath(); ctx.arc(cx + Math.sin(sAngle) * (15 + sp * 5), cy - sRise, 1.5, 0, 6.28); ctx.fill();
            }
          }

          // beam ignite to next island (flat fill)
          if (ce > 0.8 && ce < 2.0 && i < levels.length - 1) {
            const bP = Math.min(1, (ce - 0.8) / 0.8);
            const next = nodeScreenPos[i + 1];
            if (next) {
              const bx = nodeScreenPos[i].x;
              const by = nodeScreenPos[i].y + 55;
              const nx2 = next.x;
              const ny2 = next.y - 25;
              const bmx = (bx + nx2) / 2 + (bx < nx2 ? -50 : 50);
              const bmy = (by + ny2) / 2;
              const pt = bP;
              const px2 = (1-pt)*(1-pt)*bx + 2*(1-pt)*pt*bmx + pt*pt*nx2;
              const py2 = (1-pt)*(1-pt)*by + 2*(1-pt)*pt*bmy + pt*pt*ny2;
              ctx.fillStyle = `rgba(0,230,118,${0.6 * (1 - bP * 0.5)})`;
              ctx.beginPath(); ctx.arc(px2, py2, 8, 0, 6.28); ctx.fill();
              ctx.fillStyle = `rgba(255,255,255,${0.9 * (1 - bP * 0.3)})`;
              ctx.beginPath(); ctx.arc(px2, py2, 3, 0, 6.28); ctx.fill();
            }
          }
        }

        ctx.restore();
        labelPos.push({ x: cx, y: ry + depth + 22 * sc, id: lv.id });
      }

      // METEORS (simple stroke)
      for (let m = 0; m < 3; m++) {
        const phase = (t * 0.08 + m * 0.35) % 1;
        if (phase > 0.02 && phase < 0.85) {
          const mx2 = width * 1.1 - phase * width * 1.4;
          const my2 = height * (0.08 + m * 0.28) + phase * height * 0.2;
          const mLen = 60 + m * 25;
          ctx.save();
          ctx.translate(mx2, my2);
          ctx.rotate(-0.45);
          ctx.strokeStyle = `rgba(200,220,255,${0.2 + m * 0.05})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(-mLen, 0); ctx.lineTo(10, 0); ctx.stroke();
          ctx.restore();
        }
      }

      // ALL COMPLETE effects
      if (allDone && nodeScreenPos.length > 0) {
        for (let i = 0; i < nodeScreenPos.length; i++) {
          const np = nodeScreenPos[i];
          const waveP = (Math.sin(t * 2 - i * 0.15) + 1) / 2;
          const pulseR = 30 + waveP * 25;
          ctx.strokeStyle = `rgba(0,230,118,${0.1 + waveP * 0.15})`;
          ctx.lineWidth = 2 * (1 - waveP) + 0.5;
          ctx.beginPath(); ctx.arc(np.x, np.y, pulseR, 0, 6.28); ctx.stroke();
          ctx.fillStyle = `rgba(0,230,118,${(0.1 + waveP * 0.15) * 0.2})`;
          ctx.beginPath(); ctx.arc(np.x, np.y, pulseR, 0, 6.28); ctx.fill();
        }

        const topNode = nodeScreenPos[0];
        const portalX = topNode.x;
        const portalY2 = topNode.y - 100;
        const teaserPulse = (Math.sin(t * 1.5) + 1) / 2;
        const teaserR = 20 + teaserPulse * 8;
        ctx.strokeStyle = `rgba(180,120,255,${0.3 + teaserPulse * 0.3})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(portalX, portalY2, teaserR, 0, 6.28); ctx.stroke();
        ctx.fillStyle = `rgba(140,80,220,${0.15 + teaserPulse * 0.1})`;
        ctx.beginPath(); ctx.arc(portalX, portalY2, teaserR, 0, 6.28); ctx.fill();
        for (let tp = 0; tp < 3; tp++) {
          const tAngle = t * 1.2 + (tp / 3) * 6.28;
          const tDist = teaserR + 8 + Math.sin(t * 2 + tp) * 4;
          ctx.fillStyle = `rgba(180,120,255,${0.4 + teaserPulse * 0.3})`;
          ctx.beginPath(); ctx.arc(portalX + Math.cos(tAngle) * tDist, portalY2 + Math.sin(tAngle) * tDist * 0.6, 1.5, 0, 6.28); ctx.fill();
        }
        ctx.fillStyle = `rgba(200,160,255,${0.5 + teaserPulse * 0.3})`;
        ctx.font = "bold 16px 'Orbitron',sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("?", portalX, portalY2);
      }

      onNodePositions(labelPos);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); if (scrollEl) scrollEl.removeEventListener("scroll", onScroll); };
  }, []);

  return <canvas ref={ref} style={{ position: "sticky", top: 0, left: 0, width, height, zIndex: 1, display: "block", willChange: "transform" }} />;
}
