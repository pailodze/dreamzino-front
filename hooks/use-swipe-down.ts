'use client'
import { useRef, useCallback, TouchEvent, RefObject } from 'react';

interface UseSwipeDownOptions {
  onSwipeDown: () => void;
  threshold?: number;
  scrollableRef?: RefObject<HTMLElement | null>;
}

export const useSwipeDown = ({ onSwipeDown, threshold = 120, scrollableRef }: UseSwipeDownOptions) => {
  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const wasAtTop = useRef<boolean>(false);

  const onTouchStart = useCallback((e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;

    // Check if scrollable content is at top when touch starts
    if (scrollableRef?.current) {
      wasAtTop.current = scrollableRef.current.scrollTop <= 0;
    } else {
      wasAtTop.current = true;
    }
  }, [scrollableRef]);

  const onTouchEnd = useCallback((e: TouchEvent) => {
    if (touchStartY.current === null || touchStartX.current === null) {
      return;
    }

    const touchEndY = e.changedTouches[0].clientY;
    const touchEndX = e.changedTouches[0].clientX;

    const deltaY = touchEndY - touchStartY.current;
    const deltaX = Math.abs(touchEndX - touchStartX.current);

    // Only trigger if:
    // 1. Content was at top when swipe started
    // 2. Vertical swipe is dominant and downward
    if (wasAtTop.current && deltaY > threshold && deltaY > deltaX) {
      onSwipeDown();
    }

    touchStartY.current = null;
    touchStartX.current = null;
    wasAtTop.current = false;
  }, [onSwipeDown, threshold]);

  return {
    onTouchStart,
    onTouchEnd,
  };
};
