"use client";

import { useState } from "react";
import { BentoCard } from "../components/BentoCard";
import { TrendUpIcon } from "../components/icons";

/* same transparent model as the standalone calculator */
const ROI_AUTOMATION = 0.7; // share of calls Dynoz handles without a human
const ROI_HANDLE_MIN = 5; // avg minutes a staff member spends per call
const ROI_RECOVERY = 0.35; // share of missed calls that convert once answered 24/7
const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex h-[26px] items-center justify-between gap-3 whitespace-nowrap">
        <span className="min-w-0 truncate text-[13px] font-medium text-[#807E90]">{label}</span>
        <span className="shrink-0 rounded-full border border-[#F0F0F3] bg-white px-2.5 py-0.5 text-[13px] font-bold tabular-nums text-[#1B1834] shadow-[0_4px_10px_rgba(0,0,0,0.04)]">
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        className="roi-range mt-2.5"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        style={{
          background: `linear-gradient(90deg, #9d5bb5 0%, #c72a93 ${pct}%, #EEEDF2 ${pct}%, #EEEDF2 100%)`,
        }}
      />
    </div>
  );
}

export function RoiCard() {
  const [calls, setCalls] = useState(3000);
  const [staffCost, setStaffCost] = useState(300);
  const [bookingValue, setBookingValue] = useState(8000);
  const [missedPct, setMissedPct] = useState(25);

  const hoursSaved = (calls * ROI_AUTOMATION * ROI_HANDLE_MIN) / 60;
  const laborSavings = hoursSaved * staffCost;
  const revenueRecovered = calls * (missedPct / 100) * ROI_RECOVERY * bookingValue;
  const annual = (laborSavings + revenueRecovered) * 12;

  return (
    <BentoCard className="min-h-[420px] md:col-span-2 xl:col-span-6" delay={0.24}>
      {/* minmax(0,…) keeps the column widths fixed regardless of the number's width */}
      <div className="grid h-full grid-cols-1 gap-7 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] sm:gap-8">
        {/* sliders */}
        <div className="flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-[24px] font-bold leading-tight tracking-tight text-[#1B1834]">
              See What Dynoz Gives Back
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#807E90]">
              Move the sliders to match your property
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Slider label="Monthly call volume" value={calls} min={200} max={15000} step={100} onChange={setCalls} format={(v) => fmt(v)} />
            <Slider label="Staff cost per hour" value={staffCost} min={100} max={800} step={25} onChange={setStaffCost} format={(v) => `₹${fmt(v)}`} />
            <Slider label="Average booking value" value={bookingValue} min={2000} max={40000} step={500} onChange={setBookingValue} format={(v) => `₹${fmt(v)}`} />
            <Slider label="Calls currently missed" value={missedPct} min={5} max={50} step={1} onChange={setMissedPct} format={(v) => `${v}%`} />
          </div>
        </div>

        {/* results */}
        <div className="flex flex-col justify-center rounded-2xl border border-[#EDE6FB] bg-gradient-to-b from-[#F6F1FE] to-white p-6 shadow-[0_16px_36px_rgba(109,59,212,0.08)]">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#EFEAFC]">
              <TrendUpIcon className="h-4 w-4 text-[#7C5CE0]" />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#9B99A8]">
              Estimated annual return
            </span>
          </div>
          {/* fixed-height, single-line amount — font shrinks for long values so the
              card never grows or shifts when the sliders change */}
          <div
            className="mt-3 flex h-[46px] items-center overflow-hidden whitespace-nowrap leading-none tabular-nums text-[#a855f7]"
            style={{
              fontWeight: 700,
              letterSpacing: "-0.03em",
              fontSize:
                `₹${fmt(annual)}`.length > 13
                  ? "1.7rem"
                  : `₹${fmt(annual)}`.length > 10
                  ? "2.1rem"
                  : "2.6rem",
            }}
          >
            ₹{fmt(annual)}
          </div>

          <div className="mt-5 flex flex-col gap-3">
            {[
              { label: "Labor saved / mo", value: `₹${fmt(laborSavings)}` },
              { label: "Revenue recovered / mo", value: `₹${fmt(revenueRecovered)}` },
              { label: "Staff hours saved / mo", value: `${fmt(hoursSaved)} hrs` },
            ].map((s) => (
              <div
                key={s.label}
                className="flex h-[30px] items-center justify-between gap-3 whitespace-nowrap border-t border-[#EEEDF2] first:border-t-0"
              >
                <span className="min-w-0 truncate text-[13px] text-[#807E90]">{s.label}</span>
                <span className="shrink-0 text-[14px] font-bold tabular-nums text-[#1B1834]">{s.value}</span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[11.5px] leading-relaxed text-[#B7B5C2]">
            Estimate based on typical hospitality call patterns, book a demo for a tailored breakdown
          </p>
        </div>
      </div>
    </BentoCard>
  );
}
