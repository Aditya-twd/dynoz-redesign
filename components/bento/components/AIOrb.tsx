"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { CalendarIcon, PhoneIcon, BedIcon, BellIcon } from "./icons";

/**
 * Premium glowing AI orb with concentric rings, a central concierge bell,
 * and small hospitality icons softly orbiting around it.
 */
export function AIOrb() {
  return (
    <div className="relative mx-auto h-[190px] w-full max-w-[280px]">
      <svg viewBox="0 0 280 190" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="orb-glow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#C9B6F5" stopOpacity="0.5" />
            <stop offset="1" stopColor="#C9B6F5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="orb-core" cx="0.42" cy="0.36" r="0.7">
            <stop stopColor="#F3EEFF" />
            <stop offset="0.6" stopColor="#E4D8FB" />
            <stop offset="1" stopColor="#D2BEF6" />
          </radialGradient>
        </defs>

        {/* outer glow */}
        <ellipse cx="140" cy="98" rx="120" ry="90" fill="url(#orb-glow)" />

        {/* breathing rings + core */}
        <motion.g
          style={{ transformOrigin: "140px 98px" }}
          animate={{ scale: [1, 1.04, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="140" cy="98" r="72" fill="none" stroke="#D9CBF5" strokeWidth="1" opacity="0.5" />
          <circle cx="140" cy="98" r="58" fill="none" stroke="#CDBAF2" strokeWidth="1" opacity="0.7" />
          <circle cx="140" cy="98" r="44" fill="url(#orb-core)" />
          <circle cx="140" cy="98" r="44" fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.7" />
        </motion.g>
      </svg>

      {/* central bell icon (kept crisp in HTML layer) */}
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
        <BellIcon className="h-11 w-11 text-[#6D3BD4]" />
      </div>

      {/* orbiting hospitality chips */}
      <OrbitChip className="left-[6%] top-[8%]" delay={0}>
        <CalendarIcon className="h-4 w-4 text-[#7C5CE0]" />
      </OrbitChip>
      <OrbitChip className="left-[2%] bottom-[6%]" delay={1.5}>
        <PhoneIcon className="h-4 w-4 text-[#7C5CE0]" />
      </OrbitChip>
      <OrbitChip className="right-[4%] bottom-[10%]" delay={3}>
        <BedIcon className="h-4 w-4 text-[#7C5CE0]" />
      </OrbitChip>
    </div>
  );
}

function OrbitChip({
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
      className={`absolute grid h-9 w-9 place-items-center rounded-xl border border-[#EDE6FB] bg-white shadow-[0_8px_18px_rgba(109,59,212,0.10)] ${className}`}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}
