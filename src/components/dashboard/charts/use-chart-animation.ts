"use client";

import { useEffect, useState } from "react";

const DURATION = 600;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Animates once, when the chart first renders with data, then stays off so
// later data changes don't replay it. Always off under prefers-reduced-motion.
export function useChartAnimation(ready: boolean) {
  const [done, setDone] = useState(false);
  const [reduced] = useState(prefersReducedMotion);

  useEffect(() => {
    if (!ready || done) return;
    const t = setTimeout(() => setDone(true), DURATION + 100);
    return () => clearTimeout(t);
  }, [ready, done]);

  return {
    isAnimationActive: ready && !done && !reduced,
    animationDuration: DURATION,
    animationEasing: "ease-out" as const,
  };
}
