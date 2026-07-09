"use client";

import { forwardRef } from "react";
import { motion } from "motion/react";
import { scaleIn } from "./motion";

/** Real Dynoz logomark on a small white tile so it reads on the dark pill. */
function DynozMark() {
  return (
    <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dynoz-logo.png" alt="" style={{ height: 22, width: "auto", display: "block" }} />
    </span>
  );
}

/**
 * Center brand pill — matches the site's "Book a Demo" button:
 * a neumorphic white shell wrapping a dark inner pill.
 */
const CenterPill = forwardRef<HTMLDivElement>(function CenterPill(_, ref) {
  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      className="relative z-10 inline-flex rounded-full bg-white p-2"
      style={{
        boxShadow:
          "6px 6px 14px rgba(176,172,192,0.55), -6px -6px 14px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
      }}
    >
      <span
        className="inline-flex h-[62px] items-center gap-3.5 rounded-full pl-3 pr-7"
        style={{ background: "#1a1a2e" }}
      >
        <DynozMark />
        <span
          className="text-[22px] font-bold leading-none text-white"
          style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "0.02em" }}
        >
          DYNOZ
        </span>
      </span>
    </motion.div>
  );
});

export default CenterPill;
