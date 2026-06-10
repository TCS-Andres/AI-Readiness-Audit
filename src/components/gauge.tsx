"use client";

import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

const RADIUS = 84;
const CIRCUMFERENCE = Math.PI * RADIUS;
const STROKE = 14;

interface GaugeProps {
  /** 0 to 100 */
  score: number;
  tierLabel: string;
}

/**
 * Animated semicircular score gauge. Orange fill sweeps to the score over
 * ~1.2s, then a Golden Yellow tick marks the exact spot.
 */
export function Gauge({ score, tierLabel }: GaugeProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [score]);

  const dashOffset = CIRCUMFERENCE * (1 - value / 100);

  // Tick position on the arc at the final score
  const angle = Math.PI * (1 - score / 100);
  const tickX1 = 100 + (RADIUS - 13) * Math.cos(angle);
  const tickY1 = 100 - (RADIUS - 13) * Math.sin(angle);
  const tickX2 = 100 + (RADIUS + 13) * Math.cos(angle);
  const tickY2 = 100 - (RADIUS + 13) * Math.sin(angle);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full max-w-[320px]">
        <svg viewBox="0 0 200 112" className="w-full" aria-hidden="true">
          <path
            d={`M ${100 - RADIUS} 100 A ${RADIUS} ${RADIUS} 0 0 1 ${100 + RADIUS} 100`}
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth={STROKE}
            strokeLinecap="round"
          />
          <path
            d={`M ${100 - RADIUS} 100 A ${RADIUS} ${RADIUS} 0 0 1 ${100 + RADIUS} 100`}
            fill="none"
            stroke="#F28D3D"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
          <motion.line
            x1={tickX1}
            y1={tickY1}
            x2={tickX2}
            y2={tickY2}
            stroke="#FCDF09"
            strokeWidth={4}
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.35 }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-1">
          <p
            className="font-display text-6xl font-bold leading-none text-white"
            role="img"
            aria-label={`Score ${score} out of 100`}
          >
            {Math.round(value)}
            <span className="text-2xl font-semibold text-white/45">/100</span>
          </p>
        </div>
      </div>
      <motion.p
        className="mt-3 font-display text-xl font-bold uppercase tracking-[0.18em] text-orange"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.4 }}
      >
        {tierLabel}
      </motion.p>
    </div>
  );
}
