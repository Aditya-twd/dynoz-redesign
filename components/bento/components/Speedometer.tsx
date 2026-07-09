"use client";

import { motion } from "motion/react";

/**
 * Decorative speedometer artwork (pure SVG — not a real gauge component).
 * Gradient arc (purple → pink → orange), tick marks, concentric rings,
 * dotted texture and a gently oscillating needle pointing to ~80%.
 */
const CX = 210;
const CY = 190;
const R = 132;

// tick marks around the 270° open-bottom arc (from 225° to 495°)
const TICKS = Array.from({ length: 37 }, (_, i) => {
  const angle = 225 + (i / 36) * 270; // degrees
  const rad = (angle * Math.PI) / 180;
  const major = i % 6 === 0;
  const inner = major ? R - 18 : R - 10;
  return {
    x1: CX + Math.cos(rad) * (R - 2),
    y1: CY + Math.sin(rad) * (R - 2),
    x2: CX + Math.cos(rad) * inner,
    y2: CY + Math.sin(rad) * inner,
    major,
  };
});

export function Speedometer() {
  return (
    <svg viewBox="0 0 420 340" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="speed-arc" x1="70" y1="120" x2="350" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="0.55" stopColor="#C084C8" />
          <stop offset="0.8" stopColor="#F19AB0" />
          <stop offset="1" stopColor="#F6B27A" />
        </linearGradient>
        <radialGradient id="speed-glow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#E4D8FB" stopOpacity="0.55" />
          <stop offset="1" stopColor="#E4D8FB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="speed-hub" cx="0.4" cy="0.35" r="0.7">
          <stop stopColor="#8B6DF0" />
          <stop offset="1" stopColor="#6D3BD4" />
        </radialGradient>
      </defs>

      {/* soft background glow */}
      <ellipse cx={CX} cy={CY - 10} rx="180" ry="150" fill="url(#speed-glow)" />

      {/* concentric rings */}
      <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="#EBE4FA" strokeWidth="1" opacity="0.7" />
      <circle cx={CX} cy={CY} r={R - 34} fill="none" stroke="#EEE9F9" strokeWidth="1" opacity="0.7" />

      {/* dotted texture ring */}
      <circle
        cx={CX}
        cy={CY}
        r={R - 50}
        fill="none"
        stroke="#D9CEF3"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="0.5 9"
        opacity="0.6"
      />

      {/* faint full track */}
      <path
        d={`M ${CX + Math.cos((225 * Math.PI) / 180) * R} ${CY + Math.sin((225 * Math.PI) / 180) * R} A ${R} ${R} 0 1 1 ${CX + Math.cos((495 * Math.PI) / 180) * R} ${CY + Math.sin((495 * Math.PI) / 180) * R}`}
        fill="none"
        stroke="#F0ECF9"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* gradient value arc (0 → ~80%) */}
      <path
        d={`M ${CX + Math.cos((225 * Math.PI) / 180) * R} ${CY + Math.sin((225 * Math.PI) / 180) * R} A ${R} ${R} 0 1 1 ${CX + Math.cos((441 * Math.PI) / 180) * R} ${CY + Math.sin((441 * Math.PI) / 180) * R}`}
        fill="none"
        stroke="url(#speed-arc)"
        strokeWidth="14"
        strokeLinecap="round"
      />

      {/* ticks */}
      {TICKS.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={t.major ? "#B7A6E6" : "#D8CEF0"}
          strokeWidth={t.major ? 2 : 1.4}
          strokeLinecap="round"
        />
      ))}

      {/* needle — gently oscillates ±1° around 80% position */}
      <motion.g
        style={{ transformOrigin: `${CX}px ${CY}px` }}
        animate={{ rotate: [-1, 1, -1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* pointing toward upper-right (~1:20) */}
        <g transform={`rotate(48 ${CX} ${CY})`}>
          <path
            d={`M ${CX - 5} ${CY} L ${CX} ${CY - (R - 20)} L ${CX + 5} ${CY} Z`}
            fill="#6D3BD4"
          />
          <path d={`M ${CX - 4} ${CY} L ${CX} ${CY + 30} L ${CX + 4} ${CY} Z`} fill="#B7A6E6" />
        </g>
      </motion.g>

      {/* center hub */}
      <circle cx={CX} cy={CY} r="17" fill="url(#speed-hub)" />
      <circle cx={CX} cy={CY} r="17" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx={CX} cy={CY} r="6" fill="#fff" opacity="0.9" />
    </svg>
  );
}
