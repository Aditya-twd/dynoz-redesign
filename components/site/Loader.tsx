"use client";

import { motion } from "motion/react";

/**
 * Site loading indicator — the Dynoz waveform bars pulsing on a shared
 * baseline. The ripple is mirrored around the centre so the outer bars move
 * together and no single edge bar sticks out as a stray line. Recolour + resize
 * via props.
 */
export function Loader({
  bars = 4,
  color = "#4d4a6e",
  height = 16,
  width = 3,
  className = "",
}: {
  bars?: number;
  color?: string;
  height?: number;
  width?: number;
  className?: string;
}) {
  const center = (bars - 1) / 2;
  return (
    <span aria-hidden className={`inline-flex items-end gap-[3px] ${className}`} style={{ height }}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.span
          key={i}
          className="origin-bottom rounded-full"
          style={{ width, height, background: color }}
          animate={{ scaleY: [0.55, 1, 0.55] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            // mirror the delay around the centre so left + right edges match
            delay: Math.abs(i - center) * 0.14,
          }}
        />
      ))}
    </span>
  );
}
