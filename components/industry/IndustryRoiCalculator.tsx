"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/* ------------------------------------------------------------------ *
 * Industry ROI calculator — 5 modes, one per industry, each with its
 * own inputs and its own economics
 * ------------------------------------------------------------------ */

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

interface SliderDef {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  def: number;
  format: (v: number) => string;
}

interface ModeResult {
  annual: number;
  rows: { label: string; value: string }[];
}

interface Mode {
  id: string;
  label: string;
  blurb: string;
  sliders: SliderDef[];
  compute: (v: Record<string, number>) => ModeResult;
}

const MODES: Mode[] = [
  {
    id: "hospitals",
    label: "Hospitals",
    blurb: "Appointments booked and queries answered without front desk load",
    sliders: [
      { key: "calls", label: "Monthly patient calls", min: 500, max: 30000, step: 250, def: 6000, format: fmt },
      { key: "staff", label: "Staff cost per hour", min: 150, max: 700, step: 25, def: 250, format: (v) => `₹${fmt(v)}` },
      { key: "value", label: "Average appointment value", min: 500, max: 10000, step: 100, def: 1500, format: (v) => `₹${fmt(v)}` },
      { key: "missed", label: "Calls currently missed", min: 5, max: 40, step: 1, def: 20, format: (v) => `${v}%` },
    ],
    compute: (v) => {
      const hours = (v.calls * 0.75 * 6) / 60;
      const labor = hours * v.staff;
      const revenue = v.calls * (v.missed / 100) * 0.4 * v.value;
      return {
        annual: (labor + revenue) * 12,
        rows: [
          { label: "Front desk cost saved / mo", value: `₹${fmt(labor)}` },
          { label: "Appointment revenue recovered / mo", value: `₹${fmt(revenue)}` },
          { label: "Staff hours saved / mo", value: `${fmt(hours)} hrs` },
        ],
      };
    },
  },
  {
    id: "restaurants",
    label: "Restaurants",
    blurb: "Tables filled and orders tracked while service keeps moving",
    sliders: [
      { key: "calls", label: "Monthly calls", min: 300, max: 20000, step: 100, def: 4000, format: fmt },
      { key: "staff", label: "Staff cost per hour", min: 100, max: 600, step: 25, def: 200, format: (v) => `₹${fmt(v)}` },
      { key: "value", label: "Average table value", min: 300, max: 5000, step: 100, def: 1200, format: (v) => `₹${fmt(v)}` },
      { key: "missed", label: "Calls missed in rush hours", min: 10, max: 60, step: 1, def: 30, format: (v) => `${v}%` },
    ],
    compute: (v) => {
      const hours = (v.calls * 0.8 * 3) / 60;
      const labor = hours * v.staff;
      const revenue = v.calls * (v.missed / 100) * 0.5 * v.value;
      return {
        annual: (labor + revenue) * 12,
        rows: [
          { label: "Host labour saved / mo", value: `₹${fmt(labor)}` },
          { label: "Covers recovered / mo", value: `₹${fmt(revenue)}` },
          { label: "Staff hours saved / mo", value: `${fmt(hours)} hrs` },
        ],
      };
    },
  },
  {
    id: "otas",
    label: "OTAs",
    blurb: "Support at booking platform scale in every language",
    sliders: [
      { key: "calls", label: "Monthly support calls", min: 5000, max: 200000, step: 1000, def: 40000, format: fmt },
      { key: "cost", label: "Cost per handled call", min: 30, max: 300, step: 5, def: 90, format: (v) => `₹${fmt(v)}` },
      { key: "resolve", label: "Calls resolved by AI", min: 30, max: 90, step: 1, def: 65, format: (v) => `${v}%` },
      { key: "value", label: "Average booking value", min: 3000, max: 50000, step: 500, def: 12000, format: (v) => `₹${fmt(v)}` },
    ],
    compute: (v) => {
      const deflected = v.calls * (v.resolve / 100);
      const support = deflected * v.cost;
      const retained = v.calls * 0.02 * v.value;
      const hours = (deflected * 4) / 60;
      return {
        annual: (support + retained) * 12,
        rows: [
          { label: "Support cost saved / mo", value: `₹${fmt(support)}` },
          { label: "Bookings retained / mo", value: `₹${fmt(retained)}` },
          { label: "Agent hours saved / mo", value: `${fmt(hours)} hrs` },
        ],
      };
    },
  },
  {
    id: "airports",
    label: "Airports",
    blurb: "Passenger inquiries answered without growing the call centre",
    sliders: [
      { key: "calls", label: "Monthly passenger inquiries", min: 10000, max: 500000, step: 5000, def: 80000, format: fmt },
      { key: "cost", label: "Cost per handled call", min: 40, max: 250, step: 5, def: 100, format: (v) => `₹${fmt(v)}` },
      { key: "resolve", label: "Calls resolved by AI", min: 30, max: 90, step: 1, def: 60, format: (v) => `${v}%` },
      { key: "value", label: "Average rebooking value", min: 2000, max: 20000, step: 250, def: 6000, format: (v) => `₹${fmt(v)}` },
    ],
    compute: (v) => {
      const deflected = v.calls * (v.resolve / 100);
      const support = deflected * v.cost;
      const revenue = v.calls * 0.01 * v.value;
      const hours = (deflected * 3) / 60;
      return {
        annual: (support + revenue) * 12,
        rows: [
          { label: "Call centre cost saved / mo", value: `₹${fmt(support)}` },
          { label: "Rebookings captured / mo", value: `₹${fmt(revenue)}` },
          { label: "Agent hours saved / mo", value: `${fmt(hours)} hrs` },
        ],
      };
    },
  },
  {
    id: "hotels",
    label: "Hotels",
    blurb: "Every call answered, every booking captured, day and night",
    sliders: [
      { key: "calls", label: "Monthly call volume", min: 200, max: 15000, step: 100, def: 3000, format: fmt },
      { key: "staff", label: "Staff cost per hour", min: 100, max: 800, step: 25, def: 300, format: (v) => `₹${fmt(v)}` },
      { key: "value", label: "Average booking value", min: 2000, max: 40000, step: 500, def: 8000, format: (v) => `₹${fmt(v)}` },
      { key: "missed", label: "Calls currently missed", min: 5, max: 50, step: 1, def: 25, format: (v) => `${v}%` },
    ],
    compute: (v) => {
      const hours = (v.calls * 0.7 * 5) / 60;
      const labor = hours * v.staff;
      const revenue = v.calls * (v.missed / 100) * 0.35 * v.value;
      return {
        annual: (labor + revenue) * 12,
        rows: [
          { label: "Labour saved / mo", value: `₹${fmt(labor)}` },
          { label: "Revenue recovered / mo", value: `₹${fmt(revenue)}` },
          { label: "Staff hours saved / mo", value: `${fmt(hours)} hrs` },
        ],
      };
    },
  },
];

const defaultsFor = (m: Mode) =>
  Object.fromEntries(m.sliders.map((s) => [s.key, s.def]));

function Slider({
  def,
  value,
  onChange,
}: {
  def: SliderDef;
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - def.min) / (def.max - def.min)) * 100;
  return (
    <div>
      <div className="flex h-[28px] items-center justify-between gap-3 whitespace-nowrap">
        <span className="min-w-0 truncate text-[14px] font-medium text-[#6e6e78]">{def.label}</span>
        <span
          className="shrink-0 rounded-full bg-white px-3 py-0.5 text-[14px] font-bold tabular-nums text-[#1a1a2e]"
          style={{ boxShadow: "inset 2px 2px 4px rgba(176,172,192,0.45), inset -2px -2px 4px rgba(255,255,255,0.9)" }}
        >
          {def.format(value)}
        </span>
      </div>
      <input
        type="range"
        className="roi-range mt-3"
        min={def.min}
        max={def.max}
        step={def.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={def.label}
        style={{
          background: `linear-gradient(90deg, #51525a 0%, #1a1a2e ${pct}%, #EEEDF2 ${pct}%, #EEEDF2 100%)`,
        }}
      />
    </div>
  );
}

export default function IndustryRoiCalculator() {
  const [modeId, setModeId] = useState("hotels");
  const [values, setValues] = useState<Record<string, Record<string, number>>>(
    () => Object.fromEntries(MODES.map((m) => [m.id, defaultsFor(m)]))
  );

  const mode = MODES.find((m) => m.id === modeId)!;
  const v = values[mode.id];
  const result = mode.compute(v);
  const amount = `₹${fmt(result.annual)}`;

  return (
    <div className="mx-auto mt-28 max-w-[1080px] lg:mt-40">
      {/* header */}
      <div className="text-center">
        <h2
          className="mx-auto max-w-[760px] text-[#1a1a2e]"
          style={{ fontWeight: 700, fontSize: "clamp(1.9rem, 4.6vw, 3.2rem)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
        >
          See what Dynoz gives back
        </h2>
        <p className="mx-auto mt-4 max-w-[540px] text-[16px] leading-relaxed text-[#6e6e78]">
          Pick your industry, move the sliders to match your operation and watch the return build
        </p>
      </div>

      {/* mode tabs */}
      <div className="mt-9 flex justify-center">
        <div
          className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white p-1.5"
          style={{
            boxShadow:
              "6px 6px 14px rgba(176,172,192,0.5), -6px -6px 14px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
          }}
        >
          {MODES.map((m) => {
            const active = m.id === modeId;
            return (
              <motion.button
                key={m.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setModeId(m.id)}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                  active ? "text-white" : "text-[#6e6e78] hover:text-[#1a1a2e]"
                }`}
                style={active ? { background: "#1a1a2e" } : undefined}
              >
                {m.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* calculator card */}
      <div
        className="mt-10 rounded-[28px] bg-white p-7 sm:p-10"
        style={{
          border: "1px solid rgba(176,172,192,0.4)",
          boxShadow:
            "10px 10px 26px rgba(176,172,192,0.55), -10px -10px 26px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.5)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12"
          >
            {/* inputs */}
            <div className="flex flex-col gap-6">
              <p className="text-[14.5px] leading-relaxed text-[#6e6e78]">{mode.blurb}</p>
              {mode.sliders.map((s) => (
                <Slider
                  key={s.key}
                  def={s}
                  value={v[s.key]}
                  onChange={(nv) =>
                    setValues((prev) => ({
                      ...prev,
                      [mode.id]: { ...prev[mode.id], [s.key]: nv },
                    }))
                  }
                />
              ))}
            </div>

            {/* results */}
            <div
              className="flex flex-col justify-center rounded-[22px] p-7 sm:p-8"
              style={{
                background: "#ececf0",
                boxShadow:
                  "inset 3px 3px 8px rgba(176,172,192,0.5), inset -3px -3px 8px rgba(255,255,255,0.9)",
              }}
            >
              <div className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6e6e78]">
                Estimated annual return
              </div>
              <div
                className="mt-2 flex h-[58px] items-center overflow-hidden whitespace-nowrap leading-none tabular-nums"
                style={{
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#a855f7",
                  fontSize: amount.length > 14 ? "2.1rem" : amount.length > 11 ? "2.6rem" : "3.2rem",
                }}
              >
                {amount}
              </div>

              <div className="mt-6 flex flex-col gap-3.5">
                {result.rows.map((r) => (
                  <div
                    key={r.label}
                    className="flex h-[34px] items-center justify-between gap-3 whitespace-nowrap border-t border-[#cfcfd6] first:border-t-0"
                  >
                    <span className="min-w-0 truncate text-[14px] text-[#6e6e78]">{r.label}</span>
                    <span className="shrink-0 text-[17px] font-bold tabular-nums text-[#1a1a2e]">{r.value}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[12px] leading-relaxed text-[#a0a6b4]">
                Estimate based on typical {mode.label.toLowerCase()} call patterns, book a demo for a tailored breakdown
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
