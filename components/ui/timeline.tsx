"use client";

import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

/**
 * Scroll-driven vertical timeline styled for the dark tactical theme.
 * The cyan line fills from top to bottom as the user scrolls through.
 */
export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.getBoundingClientRect().height);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full" ref={containerRef}>
      <div ref={ref} className="relative">
        {data.map((item, index) => (
          <div key={index} className="relative pb-10 pl-10">
            {/* Dot node on the timeline line */}
            <div
              className="absolute left-0 top-1 z-10 flex h-6 w-6 items-center justify-center rounded-full"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <div
                className="h-2 w-2 rounded-full"
                style={{
                  background: "var(--accent-cyan)",
                  boxShadow: "0 0 8px var(--accent-cyan-dim)",
                }}
              />
            </div>

            {/* Week / entry heading */}
            <p
              className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em]"
              style={{ color: "var(--text-secondary)" }}
            >
              {item.title}
            </p>

            {/* Entry content */}
            {item.content}
          </div>
        ))}

        {/* Static guide rail */}
        <div
          aria-hidden
          className="absolute left-[11px] top-0 w-px overflow-hidden"
          style={{ height }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, var(--glass-border) 10%, var(--glass-border) 90%, transparent 100%)",
            }}
          />

          {/* Scroll-driven cyan fill */}
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 rounded-full"
            aria-hidden
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(to bottom, var(--accent-cyan), rgba(6,182,212,0.35), transparent)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
