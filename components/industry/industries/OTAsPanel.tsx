"use client";

import { motion } from "motion/react";

const MIX = [
  { label: "Booking changes", pct: 38, color: "#1a1a2e" },
  { label: "Cancellations", pct: 26, color: "#51525a" },
  { label: "Refund status", pct: 21, color: "#9a9aa4" },
  { label: "Language support", pct: 15, color: "#d5d5da" },
];

/**
 * OTAs — a call-mix analytics widget: one stacked distribution bar with
 * legend, the supported-language set, and the conversion headline stat.
 */
export function OTAsPanel() {
  return (
    <div>
      <p className="max-w-sm text-[16px] leading-relaxed text-[#6e6e78]">
        Booking modifications, cancellations and refunds resolved in the
        traveler's own language, at OTA scale
      </p>

      {/* stacked distribution bar */}
      <div className="mt-9 max-w-md">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[#1a1a2e]">
            Call resolution mix
          </span>
          <span className="text-[12px] text-[#a0a6b4]">last 30 days</span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full">
          {MIX.map((seg, i) => (
            <motion.div
              key={seg.label}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.1 }}
              className="h-full origin-left"
              style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
            />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3">
          {MIX.map((seg) => (
            <div key={seg.label} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-[4px]"
                style={{ backgroundColor: seg.color }}
              />
              <span className="flex-1 text-[13px] text-[#515250]">{seg.label}</span>
              <span className="text-[13px] font-semibold tabular-nums text-[#1a1a2e]">
                {seg.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* headline stat */}
      <p className="mt-8 text-[13px] text-[#6e6e78]">
        <span className="text-[16px] font-bold tracking-tight text-[#1a1a2e]">
          18.6%
        </span>{" "}
        conversion increase, 30+ languages
      </p>
    </div>
  );
}
