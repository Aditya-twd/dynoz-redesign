"use client";

import { motion } from "motion/react";

const KPIS = [
  { label: "Calls handled", value: "1,248", delta: "+14.6%" },
  { label: "Appointments booked", value: "324", delta: "+9.2%" },
  { label: "Patient satisfaction", value: "94%", delta: "+7.4%" },
];

const INQUIRIES = [
  { label: "Appointment booking", pct: 42 },
  { label: "Lab test results", pct: 18 },
  { label: "Insurance & billing", pct: 15 },
];

/**
 * Hospitals — a clinical KPI dashboard: three vitals-style stat tiles
 * over a "common inquiries" distribution, closed by a compliance strip.
 */
export function HospitalsPanel() {
  return (
    <div>
      <p className="max-w-sm text-[16px] leading-relaxed text-[#6e6e78]">
        AI voice agents for patient engagement, appointments, lab reports and
        insurance queries answered around the clock
      </p>

      {/* KPI tiles */}
      <div className="mt-9 grid max-w-md grid-cols-3 gap-6">
        {KPIS.map((kpi) => (
          <div key={kpi.label}>
            <p className="text-[24px] font-bold tracking-tight text-[#1a1a2e]">
              {kpi.value}
            </p>
            <p className="mt-0.5 text-[12px] font-semibold text-emerald-600">
              ↑ {kpi.delta}
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#a0a6b4]">
              {kpi.label}
            </p>
          </div>
        ))}
      </div>

      {/* inquiry distribution */}
      <div className="mt-9 max-w-md space-y-4">
        {INQUIRIES.map((item, i) => (
          <div key={item.label} className="flex items-center gap-4">
            <span className="w-36 shrink-0 text-[13px] font-medium text-[#515250]">
              {item.label}
            </span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#EEF0F3]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${item.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.08 }}
                className="h-full rounded-full bg-[#1a1a2e]"
              />
            </div>
            <span className="w-9 text-right text-[13px] font-semibold text-[#1a1a2e]">
              {item.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
