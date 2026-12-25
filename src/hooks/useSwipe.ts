import { useRef, type TouchEvent } from "react";
export function useSwipe(move: (step: number) => void) {
  const start = useRef([0, 0]);
  return {
    onTouchStart(e: TouchEvent) {
      start.current = [e.touches[0].clientX, e.touches[0].clientY];
    },
    onTouchEnd(e: TouchEvent) {
      const t = e.changedTouches[0],
        x = t.clientX - start.current[0];
      if (
        Math.abs(x) > 45 &&
        Math.abs(x) > Math.abs(t.clientY - start.current[1]) * 1.5
      )
        move(x < 0 ? 1 : -1);
    },
  };
}
