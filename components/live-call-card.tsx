"use client";

import { useEffect, useRef, useState } from "react";

// Light source from the top-RIGHT: white highlight on the right, dark shadow on
// the left (X offsets mirrored vs the usual top-left lighting).
const neo = {
  base: "#e0e0e0",
  raised: "-9px 9px 18px #b9b9b9, 9px -9px 18px #ffffff",
  raisedSm: "-5px 5px 11px #bcbcbc, 5px -5px 11px #ffffff",
  inset: "inset -7px 7px 14px #b6b6b6, inset 7px -7px 14px #ffffff",
  insetSm: "inset -4px 4px 8px #bcbcbc, inset 4px -4px 8px #ffffff",
};

/* Deterministic pseudo-random (SSR-safe): integer-only hash so the server and
   browser produce identical bar heights — avoids hydration mismatches from
   Math.random(). */
function rnd(i: number, seed: number) {
  let x = (i * 374761393 + seed * 668265263) >>> 0;
  x = ((x ^ (x >>> 13)) * 1274126177) >>> 0;
  x = (x ^ (x >>> 16)) >>> 0;
  return x / 4294967296;
}

function Waveform({ bars = 30, active = false }: { bars?: number; active?: boolean }) {
  const heights = useRef(
    Array.from({ length: bars }, (_, i) => 15 + rnd(i, 1) * 70)
  ).current;
  const [frame, setFrame] = useState(0);
  // Gate the time-based animation until after mount so the first client render
  // matches the server HTML (no Math.sin during SSR/hydration).
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setFrame((f) => f + 1), 120);
    return () => clearInterval(id);
  }, [active]);

  const animating = mounted && active;

  return (
    <div className="flex items-center gap-[2.5px]" style={{ height: 28 }}>
      {heights.map((h, i) => {
        const animated = animating ? 15 + Math.abs(Math.sin((frame + i) * 0.45)) * 70 : h * 0.3;
        return (
          <div
            key={i}
            className="rounded-full"
            style={{
              width: 2.5,
              height: `${animated}%`,
              background: animating
                ? `rgba(0,0,0,${0.25 + Math.abs(Math.sin((frame + i) * 0.45)) * 0.55})`
                : "rgba(0,0,0,0.18)",
              transition: animating ? "height 0.1s ease, background 0.1s ease" : "none",
            }}
          />
        );
      })}
    </div>
  );
}

function GlowOrb() {
  const [tick, setTick] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const id = setInterval(() => setTick((t) => t + 1), 80);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative flex items-center justify-center" style={{ width: 110, height: 110 }}>
      {/* outer neo raised ring */}
      <div className="absolute inset-0 rounded-full" style={{ boxShadow: neo.raised }} />

      {/* very soft color blush behind orb */}
      <div
        className="absolute rounded-full blur-2xl"
        style={{
          width: 80,
          height: 80,
          background: "conic-gradient(from 200deg, rgba(251,146,60,0.45), rgba(236,72,153,0.38), rgba(168,85,247,0.38), rgba(56,189,248,0.42), rgba(251,146,60,0.45))",
        }}
      />

      {/* orb surface — neo base with barely-there tint */}
      <div
        className="relative rounded-full flex items-center justify-center overflow-hidden"
        style={{
          width: 86,
          height: 86,
          background: "radial-gradient(circle at 62% 35%, #d6d6d6, #b6b6b6 60%, #a4a4a4)",
          boxShadow: "inset -5px 5px 12px #aeaeae, inset 5px -5px 12px #f4f4f4",
        }}
      >
        {/* whisper-thin color wash overlay */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 200deg, rgba(251,146,60,0.22), rgba(236,72,153,0.20), rgba(168,85,247,0.20), rgba(56,189,248,0.22), rgba(251,146,60,0.22))",
          }}
        />

        {/* animated pulse rings */}
        {[0, 1, 2].map((ring) => {
          // Pre-mount (server + first client render) skips Math.sin for a
          // deterministic, matching base scale; animates once mounted.
          const scale = 0.34 + ring * 0.2 + (mounted ? Math.sin(tick * 0.12 + ring * 1.2) * 0.14 : 0);
          const opacity = mounted ? 0.16 - ring * 0.03 + Math.abs(Math.sin(tick * 0.12 + ring * 1.2)) * 0.12 : 0.16 - ring * 0.03;
          return (
            <div
              key={ring}
              className="absolute rounded-full"
              style={{
                width: 86 * scale,
                height: 86 * scale,
                border: `1px solid rgba(0,0,0,${opacity})`,
                transition: "all 0.08s ease",
              }}
            />
          );
        })}

        {/* center dot */}
        <div
          className="w-3 h-3 rounded-full"
          style={{ background: "#c8c8c8", boxShadow: "inset -1px 1px 3px #b0b0b0, inset 1px -1px 3px #e8e8e8" }}
        />

        {/* highlight */}
        <div
          className="absolute rounded-full"
          style={{ width: 22, height: 14, top: 14, right: 18, background: "rgba(255,255,255,0.55)", filter: "blur(5px)" }}
        />
      </div>
    </div>
  );
}

function NeoStatusItem({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3"
      style={{ background: neo.base, boxShadow: neo.raisedSm }}
    >
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
        style={{ background: neo.base, boxShadow: neo.insetSm }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold leading-tight" style={{ color: "#2a2a2a" }}>
          {title}
        </p>
        {subtitle && (
          <p className="text-xs mt-0.5" style={{ color: "#888" }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function LiveCallCard() {
  const [activeSide, setActiveSide] = useState<"left" | "right">("left");
  // Live call timer — starts at 02:37 (SSR-safe) and counts up after mount.
  const [seconds, setSeconds] = useState(157);

  useEffect(() => {
    const id = setInterval(() => setActiveSide((s) => (s === "left" ? "right" : "left")), 900);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div
      className="w-full flex items-center justify-center"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Card */}
      <div
        className="w-full rounded-3xl p-6"
        style={{
          maxWidth: 780,
          background: neo.base,
          boxShadow: "-20px 20px 40px #b4b4b4, 20px -20px 40px #ffffff",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{
              background: "#22c55e",
              boxShadow: "0 0 8px rgba(34,197,94,0.7)",
            }}
          />
          <span className="text-sm font-semibold" style={{ color: "#3a3a3a" }}>
            Live Call
          </span>
        </div>

        {/* Body: 3 columns */}
        <div className="grid items-center gap-6" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
          {/* Left: transcript */}
          <div className="flex flex-col gap-5">
            {/* Guest utterance */}
            <div
              className="rounded-2xl px-4 py-3"
              style={{ background: neo.base, boxShadow: neo.raised }}
            >
              <p className="text-sm font-semibold mb-2 leading-snug" style={{ color: "#1a1a1a" }}>
                ¿Puedo hacer el check-in temprano?
              </p>
              <Waveform bars={30} active={activeSide === "left"} />
            </div>

            {/* Translation badge */}
            <div className="flex items-center justify-center gap-2">
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-lg"
                style={{ background: neo.base, boxShadow: neo.insetSm, color: "#555" }}
              >
                ES
              </span>
              <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                <path d="M0 5h16M13 1.5l4 3.5-4 3.5" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-lg"
                style={{ background: neo.base, boxShadow: neo.insetSm, color: "#555" }}
              >
                EN
              </span>
            </div>

            {/* Translation */}
            <div
              className="rounded-2xl px-4 py-3"
              style={{ background: neo.base, boxShadow: neo.inset }}
            >
              <p className="text-left text-sm font-semibold mb-2 leading-snug" style={{ color: "#1a1a1a" }}>
                Can I check-in early?
              </p>
              <Waveform bars={30} active={activeSide === "right"} />
            </div>
          </div>

          {/* Center: orb */}
          <div className="flex flex-col items-center gap-4">
            <GlowOrb />
            <span className="listening-label inline-flex items-baseline text-xs font-semibold tracking-widest uppercase" style={{ color: "#555" }}>
              Listening
              <span className="listening-dots inline-flex ml-0.5">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            </span>
          </div>

          {/* Right: status */}
          <div className="flex flex-col gap-3">
            <NeoStatusItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              }
              title="100% Automated"
            />
            <NeoStatusItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              }
              title="OPERA PMS"
            />
            <NeoStatusItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              }
              title="Reservation Found"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-5 mt-6 pt-5" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
          {/* Call in Progress pill */}
          <div
            className="flex items-center gap-2 rounded-full px-5 py-2"
            style={{ background: neo.base, boxShadow: neo.raised }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "#2a2a2a", boxShadow: "0 0 5px rgba(0,0,0,0.35)" }}
            />
            <span className="text-sm font-semibold" style={{ color: "#2a2a2a" }}>
              Call in Progress
            </span>
          </div>

          {/* Timer */}
          <div
            className="rounded-xl px-4 py-2"
            style={{ background: neo.base, boxShadow: neo.inset }}
          >
            <span className="text-base font-bold tabular-nums" style={{ color: "#3a3a3a" }}>
              {mm}:{ss}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
