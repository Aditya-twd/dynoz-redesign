"use client";

import { motion } from "motion/react";

const REQUESTS = [
  { label: "Room bookings", count: 46 },
  { label: "Housekeeping", count: 18 },
  { label: "Concierge", count: 12 },
];

const RING_RADIUS = 44;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const OCCUPANCY = 0.87;

/**
 * Hotels — a front-desk utilization view: tonight's occupancy ring next
 * to a guest-request breakdown, closed by the satisfaction score.
 */
export function HotelsPanel() {
  return (
    <div>
      <p className="max-w-sm text-[16px] leading-relaxed text-[#6e6e78]">
        Bookings, check-ins and guest requests handled end to end, so the
        front desk feels fully staffed at 2 AM
      </p>

      <div className="mt-9 flex max-w-md flex-col gap-8 sm:flex-row sm:items-center">
        {/* occupancy ring */}
        <div className="relative mx-auto h-36 w-36 shrink-0 sm:mx-0">
          <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90">
            <circle
              cx="56"
              cy="56"
              r={RING_RADIUS}
              fill="none"
              stroke="#e6e6ec"
              strokeWidth="11"
            />
            <motion.circle
              cx="56"
              cy="56"
              r={RING_RADIUS}
              fill="none"
              stroke="#1a1a2e"
              strokeWidth="11"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
              whileInView={{
                strokeDashoffset: RING_CIRCUMFERENCE * (1 - OCCUPANCY),
              }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[26px] font-bold tracking-tight text-[#1a1a2e]">
              87%
            </span>
            <span className="text-[11.5px] font-medium text-[#a0a6b4]">
              booked tonight
            </span>
          </div>
        </div>

        {/* tonight's request breakdown */}
        <div className="min-w-0 flex-1">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-[#a0a6b4]">
            Guest requests tonight
          </p>
          <ul className="space-y-4">
            {REQUESTS.map((req, i) => (
              <motion.li
                key={req.label}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.08 }}
                className="flex items-center justify-between border-b border-[#EEF0F3] pb-3 last:border-0 last:pb-0"
              >
                <span className="text-[13.5px] font-medium text-[#515250]">
                  {req.label}
                </span>
                <span className="text-[13.5px] font-bold tabular-nums text-[#1a1a2e]">
                  {req.count}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* satisfaction */}
      <p className="mt-8 text-[13px] text-[#6e6e78]">
        <span className="text-[16px] font-bold tracking-tight text-[#1a1a2e]">
          95%
        </span>{" "}
        guest satisfaction
      </p>
    </div>
  );
}
