"use client";

import { motion } from "motion/react";

/* Deterministic meteor configs (no Math.random -> no hydration mismatch).
   Each meteor falls from up-left to an impact point, then bursts with a flash + sparks. */
const METEORS = [
  { x: "12%", y: "28%", len: 130, angle: 35, fall: 1.1, delay: 0.0, period: 4.8 },
  { x: "27%", y: "46%", len: 100, angle: 38, fall: 1.3, delay: 1.3, period: 5.6 },
  { x: "44%", y: "24%", len: 150, angle: 32, fall: 1.0, delay: 2.5, period: 5.1 },
  { x: "61%", y: "42%", len: 110, angle: 40, fall: 1.2, delay: 0.7, period: 6.0 },
  { x: "78%", y: "28%", len: 120, angle: 34, fall: 1.15, delay: 3.1, period: 4.5 },
  { x: "89%", y: "48%", len: 90, angle: 36, fall: 1.25, delay: 1.9, period: 6.3 },
];

const RAD = Math.PI / 180;

// Dynoz logo gradient colours (orange -> pink -> magenta -> purple -> blue)
const LOGO_COLORS = ["#ff8a3d", "#ff5a7e", "#ec4899", "#a855f7", "#6366f1", "#38bdf8"];

// sparks that fly out from the impact point
const SPARKS = [
  { a: 18, r: 24 },
  { a: 72, r: 18 },
  { a: 126, r: 26 },
  { a: 188, r: 16 },
  { a: 242, r: 22 },
  { a: 312, r: 20 },
];

export function Meteors({ className }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      {METEORS.map((m, i) => {
        const color = LOGO_COLORS[i % LOGO_COLORS.length];
        const dist = m.len + 230;
        const dx = dist * Math.cos(m.angle * RAD);
        const dy = dist * Math.sin(m.angle * RAD);
        const impact = m.delay + m.fall; // when the streak reaches the ground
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
                background: `linear-gradient(90deg, ${color}00 0%, ${color}e6 65%, ${color} 100%)`,
                filter: `drop-shadow(0 0 5px ${color}cc)`,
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

            {/* impact flash — bright white core blooming into the colour */}
            <motion.div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 22,
                height: 22,
                marginLeft: -11,
                marginTop: -11,
                borderRadius: "50%",
                background: `radial-gradient(circle, #ffffff 0%, ${color} 42%, ${color}00 72%)`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1, 2.3], opacity: [0, 1, 0] }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
                times: [0, 0.25, 1],
                repeat: Infinity,
                repeatDelay: m.period - 0.5,
                delay: impact,
              }}
            />

            {/* expanding shock ring */}
            <motion.div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                borderRadius: "9999px",
                border: `1.5px solid ${color}`,
              }}
              initial={{ width: 0, height: 0, marginLeft: 0, marginTop: 0, opacity: 0 }}
              animate={{
                width: [0, 60],
                height: [0, 60],
                marginLeft: [0, -30],
                marginTop: [0, -30],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                times: [0, 0.15, 1],
                repeat: Infinity,
                repeatDelay: m.period - 0.8,
                delay: impact,
              }}
            />

            {/* radiating sparks */}
            {SPARKS.map((s, si) => {
              const sdx = s.r * Math.cos(s.a * RAD);
              const sdy = s.r * Math.sin(s.a * RAD);
              return (
                <motion.div
                  key={si}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 3,
                    height: 3,
                    marginLeft: -1.5,
                    marginTop: -1.5,
                    borderRadius: "50%",
                    background: color,
                    filter: `drop-shadow(0 0 3px ${color})`,
                  }}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 1 }}
                  animate={{ x: [0, sdx], y: [0, sdy], opacity: [0, 1, 0], scale: [1.3, 0.3] }}
                  transition={{
                    duration: 0.6,
                    ease: "easeOut",
                    times: [0, 0.3, 1],
                    repeat: Infinity,
                    repeatDelay: m.period - 0.6,
                    delay: impact,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
