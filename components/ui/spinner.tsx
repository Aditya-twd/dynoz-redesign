"use client";

import { motion } from "motion/react";

/** Professional circular spinner — a thin ring with a bright arc rotating continuously. */
export function Spinner({
  size = 18,
  stroke = 2,
  color = "#ffffff",
  track = "rgba(255,255,255,0.28)",
  className = "",
}: {
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden
      className={`inline-block shrink-0 rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        border: `${stroke}px solid ${track}`,
        borderTopColor: color,
        boxSizing: "border-box",
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
    />
  );
}
