"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Decorative organic performance wave for the hero card.
 * Two soft gradient layers, a highlight blob that slowly drifts, node dots,
 * and two floating pill labels connected to the wave.
 */
export function PerformanceWave() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-t-[20px]">
      <svg
        viewBox="0 0 620 240"
        preserveAspectRatio="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave-fill-back" x1="0" y1="0" x2="620" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FBE7D6" stopOpacity="0.7" />
            <stop offset="0.45" stopColor="#F3D9F1" stopOpacity="0.6" />
            <stop offset="1" stopColor="#DCD5F7" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="wave-fill-front" x1="0" y1="0" x2="620" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E9DEF9" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#EAD7F3" stopOpacity="0.7" />
            <stop offset="1" stopColor="#F7E4EA" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="wave-line" x1="0" y1="0" x2="620" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B49BF0" />
            <stop offset="0.6" stopColor="#C9A6E8" />
            <stop offset="1" stopColor="#F0B9C7" />
          </linearGradient>
          <radialGradient id="wave-glow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#F6D9E8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#F6D9E8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* slowly drifting highlight glow */}
        <motion.ellipse
          cx="430"
          cy="150"
          rx="150"
          ry="90"
          fill="url(#wave-glow)"
          animate={{ cx: [380, 470, 380] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* back wave */}
        <path
          d="M0,150 C60,120 120,160 180,168 C250,178 300,120 360,110 C420,100 470,70 520,88 C560,100 600,120 620,118 L620,240 L0,240 Z"
          fill="url(#wave-fill-back)"
        />
        {/* front wave */}
        <path
          d="M0,182 C70,150 130,196 200,202 C270,208 320,158 380,146 C440,134 490,104 540,124 C580,138 610,158 620,152 L620,240 L0,240 Z"
          fill="url(#wave-fill-front)"
        />
        {/* front line */}
        <path
          d="M0,182 C70,150 130,196 200,202 C270,208 320,158 380,146 C440,134 490,104 540,124 C580,138 610,158 620,152"
          fill="none"
          stroke="url(#wave-line)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* node dots on the line */}
        <Node cx={380} cy={146} />
        <Node cx={540} cy={124} />
        <circle cx="200" cy="202" r="3" fill="#C9A6E8" opacity="0.6" />
      </svg>

      {/* floating pill labels */}
      <FloatingPill className="left-[27%] top-[38%]" delay={0}>
        Lower Manual Work
      </FloatingPill>
      <FloatingPill className="right-[6%] top-[8%]" delay={1.2}>
        Higher Bookings
      </FloatingPill>
    </div>
  );
}

function Node({ cx, cy }: { cx: number; cy: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="7" fill="#7C5CE0" opacity="0.16" />
      <circle cx={cx} cy={cy} r="3.4" fill="#7C5CE0" />
      <circle cx={cx} cy={cy} r="1.4" fill="#fff" />
    </>
  );
}

function FloatingPill({
  children,
  className,
  delay,
}: {
  children: ReactNode;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div className="whitespace-nowrap rounded-full border border-[#D8C7F5] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#6D3BD4] shadow-[0_8px_20px_rgba(109,59,212,0.14)]">
        {children}
      </div>
      {/* connector down to the wave */}
      <div className="mx-auto mt-0.5 h-6 w-px bg-gradient-to-b from-[#C9A6E8] to-transparent" />
    </motion.div>
  );
}
