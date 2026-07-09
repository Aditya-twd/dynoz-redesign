"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Shared card shell for the Dynoz bento grid.
 * White surface, 28px radius, 1px hairline border, soft floating shadow,
 * subtle inner top highlight, fade-up on scroll and -6px hover lift.
 */
export function BentoCard({ children, className = "", delay = 0 }: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[28px] border border-[#ECECEC] bg-white p-8 shadow-[0_25px_60px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_34px_80px_rgba(0,0,0,0.10)] ${className}`}
    >
      {/* very subtle inner highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[28px] bg-gradient-to-b from-white/70 to-transparent" />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}
