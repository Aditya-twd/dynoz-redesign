"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useSpring, useTransform } from "motion/react";
import {
  ArrowRight,
  BedDouble,
  CalendarCheck,
  Clock,
  Globe,
  PhoneCall,
  Plane,
  Stethoscope,
  TrendingUp,
  UtensilsCrossed,
  Users,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ *
 * Industry ROI calculator — every industry is its own model: its own
 * inputs, its own economics, its own breakdown and its own signature
 * rate gauge
 * ------------------------------------------------------------------ */

const fmt = (n: number) => Math.round(n).toLocaleString("en-IN");
const rupee = (n: number) => `₹${fmt(n)}`;

interface SliderDef {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  def: number;
  format: (v: number) => string;
}

interface Contribution {
  label: string;
  value: number;
}
interface ChipDef {
  icon: LucideIcon;
  label: string;
  value: string;
}
interface GaugeDef {
  pct: number;
  title: string;
  caption: string;
}
interface ModeResult {
  annual: number;
  monthly: number;
  breakdown: Contribution[];
  chips: ChipDef[];
  gauge: GaugeDef;
}

interface Mode {
  id: string;
  label: string;
  icon: LucideIcon;
  accent: string;
  blurb: string;
  caption: string;
  sliders: SliderDef[];
  compute: (v: Record<string, number>) => ModeResult;
}

const pctFmt = (v: number) => `${v}%`;

const MODES: Mode[] = [
  {
    id: "hospitals",
    label: "Hospitals",
    icon: Stethoscope,
    accent: "#12A594",
    blurb: "After-hours triage answered and no-shows cut with automatic reminders",
    caption: "recovered across your patient lines every year",
    sliders: [
      { key: "calls", label: "Monthly patient calls", min: 500, max: 30000, step: 250, def: 6000, format: fmt },
      { key: "afterHours", label: "Calls after hours", min: 10, max: 60, step: 1, def: 35, format: pctFmt },
      { key: "value", label: "Average appointment value", min: 500, max: 10000, step: 100, def: 1500, format: rupee },
      { key: "noShow", label: "Current no-show rate", min: 5, max: 40, step: 1, def: 18, format: pctFmt },
    ],
    compute: (v) => {
      const afterHoursAppts = v.calls * (v.afterHours / 100) * 0.35;
      const afterHoursRev = afterHoursAppts * v.value;
      const appts = v.calls * 0.5;
      const noShowPrevented = appts * (v.noShow / 100) * 0.5;
      const noShowRev = noShowPrevented * v.value;
      const hours = (v.calls * 0.7 * 4) / 60;
      const labor = hours * 250;
      const monthly = afterHoursRev + noShowRev + labor;
      return {
        annual: monthly * 12,
        monthly,
        breakdown: [
          { label: "After-hours appointments booked", value: afterHoursRev },
          { label: "No-shows prevented", value: noShowRev },
          { label: "Front desk cost saved", value: labor },
        ],
        chips: [
          { icon: TrendingUp, label: "Return / mo", value: rupee(monthly) },
          { icon: CalendarCheck, label: "Appointments saved / mo", value: fmt(afterHoursAppts + noShowPrevented) },
          { icon: Clock, label: "Front desk hrs / mo", value: `${fmt(hours)} hrs` },
        ],
        gauge: { pct: v.afterHours, title: "After-hours calls answered", caption: "now covered around the clock" },
      };
    },
  },
  {
    id: "restaurants",
    label: "Restaurants",
    icon: UtensilsCrossed,
    accent: "#E0873A",
    blurb: "Every rush-hour call caught and tables held instead of lost to a busy signal",
    caption: "recovered across your covers every year",
    sliders: [
      { key: "calls", label: "Monthly reservation calls", min: 300, max: 20000, step: 100, def: 4000, format: fmt },
      { key: "value", label: "Average spend per cover", min: 300, max: 5000, step: 100, def: 1200, format: rupee },
      { key: "rushMiss", label: "Calls missed at rush hour", min: 10, max: 60, step: 1, def: 30, format: pctFmt },
      { key: "noShow", label: "Current no-show rate", min: 5, max: 40, step: 1, def: 20, format: pctFmt },
    ],
    compute: (v) => {
      const rushCovers = v.calls * (v.rushMiss / 100) * 0.5;
      const rushRev = rushCovers * v.value;
      const bookings = v.calls * 0.6;
      const noShowPrevented = bookings * (v.noShow / 100) * 0.5;
      const noShowRev = noShowPrevented * v.value;
      const hours = (v.calls * 0.8 * 3) / 60;
      const labor = hours * 200;
      const monthly = rushRev + noShowRev + labor;
      return {
        annual: monthly * 12,
        monthly,
        breakdown: [
          { label: "Rush-hour covers recovered", value: rushRev },
          { label: "No-shows reduced", value: noShowRev },
          { label: "Host labour saved", value: labor },
        ],
        chips: [
          { icon: TrendingUp, label: "Return / mo", value: rupee(monthly) },
          { icon: Users, label: "Covers recovered / mo", value: fmt(rushCovers + noShowPrevented) },
          { icon: Clock, label: "Host hours / mo", value: `${fmt(hours)} hrs` },
        ],
        gauge: { pct: v.rushMiss, title: "Rush-hour calls caught", caption: "no more busy signal at 8 pm" },
      };
    },
  },
  {
    id: "otas",
    label: "OTAs",
    icon: Globe,
    accent: "#3DA9FF",
    blurb: "High-volume support deflected by AI in every language, day and night",
    caption: "recovered across your support desk every year",
    sliders: [
      { key: "contacts", label: "Monthly support contacts", min: 5000, max: 200000, step: 1000, def: 40000, format: fmt },
      { key: "aiResolve", label: "Contacts resolved by AI", min: 30, max: 90, step: 1, def: 65, format: pctFmt },
      { key: "cost", label: "Cost per handled contact", min: 30, max: 300, step: 5, def: 90, format: rupee },
      { key: "value", label: "Average booking value", min: 3000, max: 50000, step: 500, def: 12000, format: rupee },
    ],
    compute: (v) => {
      const deflected = v.contacts * (v.aiResolve / 100);
      const support = deflected * v.cost;
      const retained = v.contacts * 0.02 * v.value;
      const hours = (deflected * 4) / 60;
      const monthly = support + retained;
      return {
        annual: monthly * 12,
        monthly,
        breakdown: [
          { label: "Support cost saved", value: support },
          { label: "Bookings retained", value: retained },
        ],
        chips: [
          { icon: TrendingUp, label: "Return / mo", value: rupee(monthly) },
          { icon: PhoneCall, label: "Contacts deflected / mo", value: fmt(deflected) },
          { icon: Globe, label: "Languages covered", value: "30+" },
        ],
        gauge: { pct: v.aiResolve, title: "Resolved by AI", caption: "closed without a live agent" },
      };
    },
  },
  {
    id: "airports",
    label: "Airports",
    icon: Plane,
    accent: "#6366F1",
    blurb: "Passenger inquiries handled at terminal scale, even when a disruption hits",
    caption: "recovered across your terminals every year",
    sliders: [
      { key: "inquiries", label: "Monthly passenger inquiries", min: 10000, max: 500000, step: 5000, def: 80000, format: fmt },
      { key: "disruption", label: "Inquiries during disruptions", min: 5, max: 40, step: 1, def: 15, format: pctFmt },
      { key: "aiResolve", label: "Inquiries resolved by AI", min: 30, max: 90, step: 1, def: 60, format: pctFmt },
      { key: "value", label: "Average rebooking value", min: 2000, max: 20000, step: 250, def: 6000, format: rupee },
    ],
    compute: (v) => {
      const deflected = v.inquiries * (v.aiResolve / 100);
      const support = deflected * 100;
      const rebookings = v.inquiries * (v.disruption / 100) * 0.15;
      const rebookRev = rebookings * v.value;
      const hours = (deflected * 3) / 60;
      const monthly = support + rebookRev;
      return {
        annual: monthly * 12,
        monthly,
        breakdown: [
          { label: "Call centre cost saved", value: support },
          { label: "Rebookings captured", value: rebookRev },
        ],
        chips: [
          { icon: TrendingUp, label: "Return / mo", value: rupee(monthly) },
          { icon: PhoneCall, label: "Inquiries deflected / mo", value: fmt(deflected) },
          { icon: Clock, label: "Agent hours / mo", value: `${fmt(hours)} hrs` },
        ],
        gauge: { pct: v.aiResolve, title: "Handled by AI", caption: "steady even during disruptions" },
      };
    },
  },
  {
    id: "hotels",
    label: "Hotels",
    icon: BedDouble,
    accent: "#C72A93",
    blurb: "Missed bookings recovered and upsells offered on every call, day and night",
    caption: "recovered across your property every year",
    sliders: [
      { key: "calls", label: "Monthly call volume", min: 200, max: 15000, step: 100, def: 3000, format: fmt },
      { key: "missed", label: "Calls currently missed", min: 5, max: 50, step: 1, def: 25, format: pctFmt },
      { key: "value", label: "Average booking value", min: 2000, max: 40000, step: 500, def: 8000, format: rupee },
      { key: "upsell", label: "Guests open to an upsell", min: 5, max: 40, step: 1, def: 20, format: pctFmt },
    ],
    compute: (v) => {
      const missedRev = v.calls * (v.missed / 100) * 0.35 * v.value;
      const booked = v.calls * 0.4;
      const upsellCount = booked * (v.upsell / 100);
      const upsellRev = upsellCount * v.value * 0.15;
      const hours = (v.calls * 0.7 * 5) / 60;
      const labor = hours * 300;
      const monthly = missedRev + upsellRev + labor;
      return {
        annual: monthly * 12,
        monthly,
        breakdown: [
          { label: "Missed-call revenue recovered", value: missedRev },
          { label: "Upsell revenue added", value: upsellRev },
          { label: "Labour saved", value: labor },
        ],
        chips: [
          { icon: TrendingUp, label: "Return / mo", value: rupee(monthly) },
          { icon: BedDouble, label: "Bookings captured / mo", value: fmt(booked) },
          { icon: Clock, label: "Staff hours / mo", value: `${fmt(hours)} hrs` },
        ],
        gauge: { pct: v.missed, title: "Missed calls now booked", caption: "answered day and night" },
      };
    },
  },
];

const defaultsFor = (m: Mode) => Object.fromEntries(m.sliders.map((s) => [s.key, s.def]));

/* springed number that counts up whenever the target changes */
function AnimatedRupees({ value, style }: { value: number; style?: React.CSSProperties }) {
  const spring = useSpring(value, { stiffness: 80, damping: 18, mass: 0.6 });
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);
  const text = useTransform(spring, (v) => rupee(v));
  return <motion.span style={style}>{text}</motion.span>;
}

/* signature rate gauge — its meaning changes per industry */
function RingGauge({ pct, accent }: { pct: number; accent: string }) {
  const size = 104;
  const sw = 9;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(0, pct));
  const offset = circ * (1 - clamped / 100);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={sw} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={false}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-[22px] font-extrabold tabular-nums text-white">{Math.round(clamped)}%</span>
      </div>
    </div>
  );
}

/* horizontal meter showing one contribution's share */
function Meter({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 whitespace-nowrap">
        <span className="min-w-0 truncate text-[13.5px] text-white/60">{label}</span>
        <span className="shrink-0 text-[14.5px] font-bold tabular-nums text-white">{rupee(value)}</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
        <motion.div
          className="h-full rounded-full"
          animate={{ width: `${Math.max(3, pct)}%` }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

function Slider({
  def,
  value,
  accent,
  onChange,
}: {
  def: SliderDef;
  value: number;
  accent: string;
  onChange: (v: number) => void;
}) {
  const pct = ((value - def.min) / (def.max - def.min)) * 100;
  return (
    <div>
      <div className="flex h-[28px] items-center justify-between gap-3 whitespace-nowrap">
        <span className="min-w-0 truncate text-[13.5px] font-medium text-[#6e6e78]">{def.label}</span>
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
        style={{ background: `linear-gradient(90deg, ${accent} 0%, ${accent} ${pct}%, #EEEDF2 ${pct}%, #EEEDF2 100%)` }}
      />
      <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#a8a4b2]">
        <span>{def.format(def.min)}</span>
        <span>{def.format(def.max)}</span>
      </div>
    </div>
  );
}

const METER_ALPHA = ["", "88", "55"];

export default function IndustryRoiCalculator() {
  const [modeId, setModeId] = useState("hotels");
  const [values, setValues] = useState<Record<string, Record<string, number>>>(
    () => Object.fromEntries(MODES.map((m) => [m.id, defaultsFor(m)]))
  );

  const mode = MODES.find((m) => m.id === modeId)!;
  const Icon = mode.icon;
  const accent = mode.accent;
  const v = values[mode.id];
  const result = mode.compute(v);

  const annualStr = rupee(result.annual);
  const annualSize = annualStr.length > 15 ? "2.4rem" : annualStr.length > 12 ? "3rem" : "3.8rem";

  return (
    <div className="mx-auto mt-28 max-w-[1100px] lg:mt-40">
      {/* header */}
      <div className="text-center">
        <h2
          className="mx-auto max-w-[760px] text-[#1a1a2e]"
          style={{ fontWeight: 700, fontSize: "clamp(1.9rem, 4.6vw, 3.2rem)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
        >
          See what Dynoz gives back
        </h2>
        <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-[#6e6e78]">
          Every industry runs on its own numbers, pick yours, tune the levers that matter and watch the return build
        </p>
      </div>

      {/* mode tabs — active tab takes the industry accent */}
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
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                  active ? "text-white" : "text-[#6e6e78] hover:text-[#1a1a2e]"
                }`}
                style={active ? { background: m.accent } : undefined}
              >
                <m.icon size={16} strokeWidth={2} />
                {m.label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* calculator — result on top, tuning below */}
      <div
        className="mt-10 rounded-[32px] bg-white p-3 sm:p-4"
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
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* RESULT HERO */}
            <div
              className="relative overflow-hidden rounded-[26px] p-8 sm:p-10"
              style={{
                background: "linear-gradient(155deg, #22222f 0%, #14141f 100%)",
                boxShadow: "0 26px 54px -30px rgba(18,16,40,0.75), inset 0 1px 0 rgba(255,255,255,0.06)",
              }}
            >
              {/* accent glow + industry watermark */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full"
                style={{ background: `radial-gradient(circle, ${accent}52 0%, transparent 70%)` }}
              />
              <Icon
                aria-hidden
                size={150}
                strokeWidth={0.9}
                className="pointer-events-none absolute -right-4 top-6 text-white"
                style={{ opacity: 0.05 }}
              />

              <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                {/* left — the headline figure */}
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                      Estimated annual return
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold text-white"
                      style={{ background: `${accent}26`, boxShadow: `inset 0 0 0 1px ${accent}59` }}
                    >
                      <Icon size={13} strokeWidth={2.2} />
                      {mode.label}
                    </span>
                  </div>

                  <AnimatedRupees
                    value={result.annual}
                    style={{
                      display: "block",
                      marginTop: 14,
                      fontWeight: 800,
                      letterSpacing: "-0.035em",
                      lineHeight: 1,
                      fontSize: annualSize,
                      background: `linear-gradient(115deg, #ffffff 0%, ${accent} 98%)`,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  />
                  <p className="mt-3 text-[14px] text-white/45">{mode.caption}</p>

                  {/* industry-specific micro stats */}
                  <div className="mt-7 grid max-w-[460px] grid-cols-3 gap-5 border-t border-white/10 pt-6">
                    {result.chips.map((c) => (
                      <div key={c.label}>
                        <c.icon size={15} strokeWidth={2} style={{ color: accent }} />
                        <div className="mt-2 text-[16px] font-bold leading-none tabular-nums text-white">{c.value}</div>
                        <div className="mt-1.5 text-[11px] font-medium uppercase leading-tight tracking-[0.06em] text-white/40">
                          {c.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* right — signature gauge + where the money comes from */}
                <div className="flex flex-col gap-6 lg:border-l lg:border-white/10 lg:pl-10">
                  <div className="flex items-center gap-4">
                    <RingGauge pct={result.gauge.pct} accent={accent} />
                    <div className="min-w-0">
                      <div className="text-[15px] font-bold text-white">{result.gauge.title}</div>
                      <div className="mt-1 text-[13px] leading-snug text-white/45">{result.gauge.caption}</div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
                    <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Where the return comes from
                    </div>
                    {result.breakdown.map((b, i) => (
                      <Meter
                        key={b.label}
                        label={b.label}
                        value={b.value}
                        pct={result.monthly > 0 ? (b.value / result.monthly) * 100 : 0}
                        color={`${accent}${METER_ALPHA[i] ?? "55"}`}
                      />
                    ))}
                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-[13.5px] text-white/55">Recovered every year</span>
                      <span className="text-[17px] font-extrabold tabular-nums text-white">{rupee(result.annual)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* TUNING */}
            <div className="mt-3 rounded-[26px] bg-white px-6 py-7 sm:px-9 sm:py-8" style={{ boxShadow: "inset 0 0 0 1px rgba(176,172,192,0.28)" }}>
              <div className="flex flex-col gap-4 border-b border-[#ececf0] pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px]"
                    style={{ background: `${accent}14`, color: accent, boxShadow: `inset 0 0 0 1px ${accent}2e` }}
                  >
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <div>
                    <div className="text-[15px] font-bold text-[#1a1a2e]">Tune it to your {mode.label.toLowerCase()}</div>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-[#6e6e78]">{mode.blurb}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-3 text-[14px] font-semibold text-white transition hover:opacity-90 sm:self-auto"
                  style={{ background: "#1a1a2e" }}
                >
                  Book a demo
                  <ArrowRight size={15} strokeWidth={2.4} />
                </button>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
                {mode.sliders.map((s) => (
                  <Slider
                    key={s.key}
                    def={s}
                    accent={accent}
                    value={v[s.key]}
                    onChange={(nv) =>
                      setValues((prev) => ({ ...prev, [mode.id]: { ...prev[mode.id], [s.key]: nv } }))
                    }
                  />
                ))}
              </div>

              <p className="mt-7 text-[12px] leading-relaxed text-[#a0a6b4]">
                Estimate based on typical {mode.label.toLowerCase()} call patterns, book a demo for a tailored breakdown
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
