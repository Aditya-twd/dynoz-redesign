"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const BRAND = "linear-gradient(120deg, #C72A93 0%, #8E3CC4 52%, #3DA9FF 100%)";

/** Brand-gradient text run, used for the accented phrase inside a heading. */
export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        background: BRAND,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {children}
    </span>
  );
}

/**
 * Shared section header — eyebrow, heading, subhead — so every section on the
 * page introduces itself in the same voice. The eyebrow carries a small
 * gradient node that echoes the connector lines running through the page,
 * tying the sections together as one system.
 */
export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const aligned =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`flex max-w-[720px] flex-col ${aligned} ${className}`}
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <span
        className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6e6e78]"
        style={{
          boxShadow:
            "4px 4px 10px rgba(176,172,192,0.45), -4px -4px 10px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
        }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
            style={{ background: "#8E3CC4" }}
          />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: BRAND }} />
        </span>
        {eyebrow}
      </span>

      <h2
        className="mt-5 text-[#1a1a2e]"
        style={{ fontWeight: 700, fontSize: "clamp(1.9rem, 4.4vw, 3.1rem)", lineHeight: 1.07, letterSpacing: "-0.03em" }}
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-[560px] text-[16.5px] leading-relaxed text-[#6e6e78]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
