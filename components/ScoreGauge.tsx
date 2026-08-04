"use client";

import { useEffect, useState } from "react";

export function ScoreGauge({ score, rating }: { score: number; rating: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(score);
      return;
    }

    let frame: number;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * score));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const radius = 88;
  const circumference = Math.PI * radius; // semicircle
  const offset = circumference - (display / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg width="220" height="130" viewBox="0 0 220 130" className="overflow-visible">
        <path
          d="M 22 110 A 88 88 0 0 1 198 110"
          fill="none"
          stroke="#2A3355"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 22 110 A 88 88 0 0 1 198 110"
          fill="none"
          stroke="#E8A33D"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        {/* tick marks every 10 points */}
        {Array.from({ length: 11 }).map((_, i) => {
          const angle = Math.PI - (i / 10) * Math.PI;
          const x1 = 110 + 76 * Math.cos(angle);
          const y1 = 110 - 76 * Math.sin(angle);
          const x2 = 110 + 68 * Math.cos(angle);
          const y2 = 110 - 68 * Math.sin(angle);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#8B93A6"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>
      <div className="absolute top-[58px] flex flex-col items-center">
        <span className="font-mono text-5xl font-medium text-paper tabular-nums">
          {display}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-slate-light">
          / 100
        </span>
      </div>
      <span className="mt-2 rounded-full border border-signal/40 bg-signal/10 px-4 py-1 font-mono text-xs uppercase tracking-widest text-signal">
        {rating}
      </span>
    </div>
  );
}
