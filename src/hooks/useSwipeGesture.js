import { useRef, useCallback } from "react";

export const useSwipeGesture = (onSwipeLeft, onSwipeRight) => {
  const touchStart = useRef(null);
  const touchStartY = useRef(null);

  const handleTouchStart = useCallback((e) => {
    touchStart.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (!touchStart.current || !touchStartY.current) return;

      const touchEnd = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchStart.current - touchEnd;
      const diffY = touchStartY.current - touchEndY;

      if (Math.abs(diffY) > Math.abs(diffX)) return;

      if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
          onSwipeLeft?.();
        } else {
          onSwipeRight?.();
        }
      }

      touchStart.current = null;
      touchStartY.current = null;
    },
    [onSwipeLeft, onSwipeRight]
  );

  return { handleTouchStart, handleTouchEnd };
};
