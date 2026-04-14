'use client'
import { useRef, useCallback, TouchEvent } from 'react';

interface UseSwipeHorizontalOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

export const useSwipeHorizontal = ({
  onSwipeLeft,
  onSwipeRight,
  threshold = 50
}: UseSwipeHorizontalOptions) => {
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const onTouchStart = useCallback((e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const onTouchEnd = useCallback((e: TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const deltaX = touchEndX - touchStartX.current;
    const deltaY = Math.abs(touchEndY - touchStartY.current);
    const absDeltaX = Math.abs(deltaX);

    // Only trigger if horizontal swipe is dominant
    if (absDeltaX > threshold && absDeltaX > deltaY) {
      if (deltaX > 0 && onSwipeRight) {
        // Swiped right
        onSwipeRight();
      } else if (deltaX < 0 && onSwipeLeft) {
        // Swiped left
        onSwipeLeft();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  }, [onSwipeLeft, onSwipeRight, threshold]);

  return {
    onTouchStart,
    onTouchEnd,
  };
};
