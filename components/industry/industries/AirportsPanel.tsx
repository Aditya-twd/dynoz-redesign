"use client";

import { motion } from "motion/react";

const BOARD = [
  {
    flight: "AI 243",
    request: "Gate change announced",
    status: "Announced",
    tone: "done" as const,
  },
  {
    flight: "BA 117",
    request: "Baggage trace opened",
    status: "Resolved",
    tone: "done" as const,
  },
  {
    flight: "EK 509",
    request: "Rebooking after delay",
    status: "In progress",
    tone: "active" as const,
  },
  {
    flight: "LH 761",
    request: "Boarding assistance",
    status: "Queued",
    tone: "queued" as const,
  },
];

const TONE_STYLES = {
  done: "bg-emerald-50 text-emerald-600 border-emerald-100",
  active: "bg-[#efeff3] text-[#1a1a2e] border-[#e3e3ea]",
  queued: "bg-[#F4F5F7] text-[#6e6e78] border-[#E8E9ED]",
};

/**
 * Airports — a departure-board style request queue: monospaced flight
 * codes with live status pills, plus a daily capacity meter.
 */
export function AirportsPanel() {
  return (
    <div>
      <p className="max-w-sm text-[16px] leading-relaxed text-[#6e6e78]">
        Flight status, gate changes and baggage tracking answered instantly,
        even when every desk has a queue
      </p>

      {/* status board */}
      <div className="mt-9 max-w-md overflow-hidden rounded-2xl bg-white shadow-[5px_5px_14px_rgba(176,172,192,0.45),-5px_-5px_14px_rgba(255,255,255,0.95)]">
        <div className="flex items-center justify-between border-b border-[#F0F0F2] bg-[#FAFAFB] px-4 py-2.5">
          <span className="text-[12px] font-semibold uppercase tracking-wide text-[#a0a6b4]">
            Live request board
          </span>
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-[#1a1a2e]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#1a1a2e]" />
            updating
          </span>
        </div>
        <ul className="divide-y divide-[#F4F4F6]">
          {BOARD.slice(0, 3).map((row, i) => (
            <motion.li
              key={row.flight}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
              className="flex items-center gap-4 px-4 py-3"
            >
              <span className="w-16 shrink-0 font-mono text-[13px] font-bold tracking-tight text-[#1a1a2e]">
                {row.flight}
              </span>
              <span className="min-w-0 flex-1 truncate text-[13.5px] text-[#515250]">
                {row.request}
              </span>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${TONE_STYLES[row.tone]}`}
              >
                {row.status}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* daily capacity meter */}
      <div className="mt-8 max-w-md">
        <div className="mb-2.5 flex items-center justify-between text-[13px]">
          <span className="font-semibold text-[#1a1a2e]">
            612 flights supported today
          </span>
          <span className="text-[#a0a6b4]">78%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEF0F3]">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "78%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="h-full rounded-full bg-gradient-to-r from-[#1a1a2e] to-[#51525a]"
          />
        </div>
      </div>
    </div>
  );
}
