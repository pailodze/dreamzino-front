"use client";
import { useRef, useState, useEffect } from "react";

export const useDragScroll = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseDown = (e: MouseEvent) => {
      isDownRef.current = true;
      hasDraggedRef.current = false;
      startXRef.current = e.clientX;
      scrollLeftRef.current = element.scrollLeft;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDownRef.current) return;

      const dx = e.clientX - startXRef.current;

      if (Math.abs(dx) > 5) {
        hasDraggedRef.current = true;
        setIsDragging(true);

        // Batch scroll updates with RAF to prevent layout thrashing
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          element.scrollLeft = scrollLeftRef.current - dx;
        });
      }
    };

    const handleMouseUp = () => {
      isDownRef.current = false;
      setIsDragging(false);

      // Reset hasDragged after a microtask to allow click prevention
      setTimeout(() => {
        hasDraggedRef.current = false;
      }, 0);
    };

    const handleClick = (e: MouseEvent) => {
      if (hasDraggedRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    // Use document-level listeners for mouse move/up to handle dragging outside element
    element.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    element.addEventListener("click", handleClick, true);

    return () => {
      element.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      element.removeEventListener("click", handleClick, true);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return {
    ref,
    isDragging,
  };
};
