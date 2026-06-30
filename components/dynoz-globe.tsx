"use client";

import { type COBEOptions } from "cobe";
import { motion } from "motion/react";
import { Globe } from "@/components/ui/globe";

/* Brand-tuned config for the MagicUI globe: dense continents, logo colours, call markers. */
const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.18,
  dark: 0,
  diffuse: 1.2,
  mapSamples: 42000, // dense sampling so continents read as real landmasses
  mapBrightness: 8,
  baseColor: [0.29, 0.31, 0.66], // deep indigo continents (premium on white)
  markerColor: [0.98, 0.45, 0.36], // warm coral accent (from the logo)
  glowColor: [0.9, 0.92, 1], // soft lavender-white glow
  markers: [
    { location: [37.7595, -122.4367], size: 0.05 }, // San Francisco
    { location: [40.7128, -74.006], size: 0.08 }, // New York
    { location: [51.5072, -0.1276], size: 0.06 }, // London
    { location: [48.8566, 2.3522], size: 0.05 }, // Paris
    { location: [25.2048, 55.2708], size: 0.07 }, // Dubai
    { location: [19.076, 72.8777], size: 0.08 }, // Mumbai
    { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
    { location: [35.6762, 139.6503], size: 0.06 }, // Tokyo
    { location: [-33.8688, 151.2093], size: 0.05 }, // Sydney
  ],
};

/*
  A huge rotating earth where only the TOP cap is visible — the curved limb
  spans the full width to read as an "earth horizon". Call-related cards float
  above the surface.
*/
export function DynozGlobe() {
  return (
    // viewport: only the top slice of the oversized globe shows -> horizon curvature
    <div
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(320px, 42vw, 600px)" }}
    >
      {/* oversized + top-anchored so the limb arcs down to both edges */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{ width: "min(2400px, 215vw)", aspectRatio: "1" }}
      >
        {/* rotate -90deg: polar axis becomes horizontal -> north pole left, south pole right */}
        <div className="relative h-full w-full" style={{ transform: "rotate(-90deg)" }}>
          <Globe config={GLOBE_CONFIG} className="!max-w-none" />
        </div>
      </div>

      {/* meteor shower: streaks fall from the sky and burst on the earth surface */}
      <MeteorShower />

      {/* fade the globe's bottom edge so it blends into the page background instead of a hard cut */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5]"
        style={{
          height: "38%",
          background: "linear-gradient(to bottom, rgba(246,245,242,0) 0%, rgba(246,245,242,0.85) 60%, #f6f5f2 100%)",
        }}
      />
    </div>
  );
}

/* Deterministic meteor configs (no Math.random -> no hydration mismatch).
   Each meteor falls from up-left to an impact point on the earth, then bursts. */
const METEORS = [
  { x: "20%", y: "44%", len: 130, angle: 35, fall: 1.1, delay: 0.0, period: 4.6 },
  { x: "37%", y: "56%", len: 100, angle: 38, fall: 1.3, delay: 1.3, period: 5.4 },
  { x: "53%", y: "48%", len: 150, angle: 32, fall: 1.0, delay: 2.5, period: 4.9 },
  { x: "67%", y: "58%", len: 110, angle: 40, fall: 1.2, delay: 0.7, period: 5.8 },
  { x: "82%", y: "46%", len: 120, angle: 34, fall: 1.15, delay: 3.1, period: 4.3 },
  { x: "46%", y: "38%", len: 85, angle: 36, fall: 1.25, delay: 1.9, period: 6.1 },
];

const RAD = Math.PI / 180;

function MeteorShower() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 52%, transparent 70%)",
        maskImage: "linear-gradient(to bottom, #000 0%, #000 52%, transparent 70%)",
      }}
    >
      {METEORS.map((m, i) => {
        const dist = m.len + 230;
        const dx = dist * Math.cos(m.angle * RAD);
        const dy = dist * Math.sin(m.angle * RAD);
        return (
          <div key={i} style={{ position: "absolute", left: m.x, top: m.y }}>
            {/* streak */}
            <motion.div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: m.len,
                height: 2,
                borderRadius: 9999,
                rotate: m.angle,
                transformOrigin: "right center",
                background:
                  "linear-gradient(90deg, rgba(255,150,110,0) 0%, rgba(255,170,130,0.85) 65%, #ffffff 100%)",
                filter: "drop-shadow(0 0 4px rgba(255,150,110,0.7))",
              }}
              initial={{ x: -dx, y: -dy, opacity: 0 }}
              animate={{ x: [-dx, 0], y: [-dy, 0], opacity: [0, 1, 1, 0.9, 0] }}
              transition={{
                duration: m.fall,
                ease: "easeIn",
                times: [0, 0.12, 0.7, 0.95, 1],
                repeat: Infinity,
                repeatDelay: m.period - m.fall,
                delay: m.delay,
              }}
            />
            {/* impact flash */}
            <motion.div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 12,
                height: 12,
                marginLeft: -6,
                marginTop: -6,
                borderRadius: "50%",
                background: "radial-gradient(circle, #ffffff 0%, rgba(255,150,110,0) 70%)",
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.7, 0], opacity: [1, 0.85, 0] }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatDelay: m.period - 0.5,
                delay: m.delay + m.fall,
              }}
            />
            {/* impact ripple ring */}
            <motion.div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                borderRadius: "9999px",
                border: "2px solid rgba(255,120,90,0.75)",
              }}
              initial={{ width: 0, height: 0, marginLeft: 0, marginTop: 0, opacity: 0 }}
              animate={{
                width: [0, 48],
                height: [0, 48],
                marginLeft: [0, -24],
                marginTop: [0, -24],
                opacity: [0.9, 0],
              }}
              transition={{
                duration: 0.75,
                ease: "easeOut",
                repeat: Infinity,
                repeatDelay: m.period - 0.75,
                delay: m.delay + m.fall,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
