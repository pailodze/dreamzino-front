"use client";

import { useState, useEffect, useRef, type MutableRefObject } from "react";
import { NODE_GAP, PAD_TOP } from "../constants/cosmic-casino.constants";

export function useIntroScroll(
  scrollRef: MutableRefObject<HTMLDivElement | null>,
  containerRef: MutableRefObject<HTMLDivElement | null>,
  skip?: boolean,
  activeIndex?: number,
  levelCount?: number,
): boolean {
  const [introPlayed, setIntroPlayed] = useState<boolean>(false);
  const cancelledRef = useRef(false);

  // Cancel animation mid-flight when skip becomes true
  useEffect(() => {
    if (skip) {
      cancelledRef.current = true;
      const el = scrollRef.current;
      if (el) el.scrollTop = 0;
    }
  }, [skip, scrollRef]);

  useEffect(() => {
    if (introPlayed || skip) return;
    cancelledRef.current = false;
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
    const count = levelCount || 6;
    const timer = setTimeout(() => {
      if (cancelledRef.current) return;
      const totalH = count * NODE_GAP + PAD_TOP + 180;
      const viewH = containerRef.current?.clientHeight || 700;
      const maxScroll = Math.max(0, totalH - viewH);

      // Scroll to active island instead of bottom
      const idx = activeIndex != null && activeIndex >= 0 ? activeIndex : count - 1;
      const islandY = PAD_TOP + idx * NODE_GAP;
      const targetScroll = Math.min(Math.max(0, islandY - viewH / 2 + 60), maxScroll);

      const duration = 2200;
      const t0 = performance.now();
      const ease = (t: number): number => t < 0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
      const animate = (now: number): void => {
        if (cancelledRef.current) { el.scrollTop = 0; return; }
        const p = Math.min(1, (now-t0)/duration);
        el.scrollTop = ease(p) * targetScroll;
        if (p < 1) requestAnimationFrame(animate);
        else setIntroPlayed(true);
      };
      requestAnimationFrame(animate);
    }, 600);
    return () => clearTimeout(timer);
  }, [introPlayed, skip, scrollRef, containerRef, activeIndex, levelCount]);

  return introPlayed;
}
