"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Animate a number from 0 → target. Re-runs whenever `target` changes.
 * - `decimals`: fixed decimal places in the returned string
 * - `duration`: ms for the full count
 * - `delay`: ms to wait before starting (useful to sync with a fade-in)
 * - `enabled`: when false the value resets to 0 and waits; when it flips to
 *    true the count (re)starts. Defaults to true (count on mount). Pass an
 *    in-view boolean to trigger/re-trigger on scroll.
 * Respects prefers-reduced-motion (jumps straight to the target).
 */
export function useCountUp(
  target: number,
  decimals = 0,
  duration = 850,
  delay = 0,
  enabled = true,
): string {
  const [val, setVal] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Not active yet — hold at 0 so it can (re)animate when enabled flips true.
    if (!enabled) {
      setVal(0);
      return;
    }

    // Reduced motion: show the final value immediately.
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVal(target);
      return;
    }

    let startTime: number | null = null;
    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime - delay;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setVal(target * eased);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, delay, enabled]);

  return val.toFixed(decimals);
}
