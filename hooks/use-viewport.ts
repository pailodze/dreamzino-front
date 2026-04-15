"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const calculateViewport = (width: number) => ({
  isDesktop: width > 1024,
  isTablet: width > 768 && width <= 1024,
  isMobile: width <= 768,
});

const SERVER_VIEWPORT = calculateViewport(1025);

export const useViewport = () => {
  const [viewport, setViewport] = useState(SERVER_VIEWPORT);
  const rafRef = useRef<number | null>(null);

  const handleResize = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const width = window.innerWidth;
      setViewport(calculateViewport(width));
    });
  }, []);

  useEffect(() => {
    // Update on mount to get correct client value after hydration
    const width = window.innerWidth;
    setViewport(calculateViewport(width));

    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [handleResize]);

  return viewport;
};
