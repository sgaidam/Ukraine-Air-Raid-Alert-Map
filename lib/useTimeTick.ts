"use client";

import { useEffect, useState } from "react";

/** Re-render periodically so relative durations stay fresh. */
export function useTimeTick(intervalMs = 30000): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return tick;
}
