"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  CalendarCheck,
  Globe2,
  KeyRound,
  Lock,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Star,
} from "lucide-react";

/* shared frosted-glass tile treatment (matches the section's glass tiles) */
const glass = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.42) 100%)",
  backdropFilter: "blur(14px) saturate(150%)",
  WebkitBackdropFilter: "blur(14px) saturate(150%)",
  border: "1px solid rgba(255,255,255,0.95)",
  boxShadow:
    "0 8px 20px -8px rgba(60,50,90,0.14), 0 2px 6px rgba(17,17,17,0.04), inset 0 1px 0 rgba(255,255,255,1)",
} as const;

/* ================= Card 1 — cycling multilingual greeting ================= */

const GREETINGS: [string, string][] = [
  ["Hello!", "English"],
  ["¡Hola!", "Spanish"],
  ["Bonjour!", "French"],
  ["こんにちは", "Japanese"],
  ["नमस्ते", "Hindi"],
  ["Hallo!", "German"],
];

export function GreetingCycler() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % GREETINGS.length), 2200);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="flex flex-col gap-3">
      <div className="grid h-[124px] place-items-center overflow-hidden rounded-2xl" style={glass}>
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <div className="text-[32px] font-bold leading-tight text-violet-600">
              {GREETINGS[i][0]}
            </div>
            <div className="mt-1 text-[11.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
              {GREETINGS[i][1]}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        {["100% answered", "30+ languages", "24/7"].map((chip) => (
          <span
            key={chip}
            className="flex-1 rounded-full py-2 text-center text-[12px] font-semibold text-neutral-700"
            style={glass}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================= Card 2 — live operations feed ================= */

const EVENTS = [
  { icon: PhoneCall, text: "Call answered", sub: "Room 204", tint: "bg-blue-100 text-blue-600" },
  { icon: CalendarCheck, text: "Booking created", sub: "Deluxe King", tint: "bg-emerald-100 text-emerald-600" },
  { icon: RefreshCw, text: "PMS synced", sub: "Late checkout", tint: "bg-violet-100 text-violet-600" },
  { icon: Star, text: "Feedback logged", sub: "5.0 rating", tint: "bg-amber-100 text-amber-600" },
];

export function LiveOpsFeed() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(3);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTick((v) => v + 1), 2100);
    return () => clearInterval(t);
  }, [reduce]);

  // newest first; each row keyed by its absolute tick so rows slide as they age
  const rows = [0, 1, 2].map((o) => {
    const n = tick - o;
    return { n, e: EVENTS[((n % EVENTS.length) + EVENTS.length) % EVENTS.length] };
  });

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center gap-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Live
      </div>
      <AnimatePresence initial={false} mode="popLayout">
        {rows.map(({ n, e }) => (
          <motion.div
            key={n}
            layout
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-xl px-4 py-3"
            style={glass}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${e.tint}`}>
              <e.icon className="h-4 w-4" strokeWidth={2.2} />
            </span>
            <span className="text-[13.5px] font-semibold text-neutral-700">{e.text}</span>
            <span className="ml-auto text-[12px] text-neutral-400">{e.sub}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ================= Card 3 — compact security grid ================= */

const SECURE = [
  { icon: Lock, label: "Encrypted" },
  { icon: KeyRound, label: "Role-based" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Globe2, label: "Global" },
];

/* A continuous "security audit": a verification pass travels tile to tile —
   the active tile lifts, a scan line sweeps across it, then its icon stamps
   into a green check before the pass moves on. */
export function SecureGrid() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [verified, setVerified] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      setActive((v) => {
        const next = (v + 1) % SECURE.length;
        // stamp the tile we just finished scanning; reset when a new lap starts
        setVerified((prev) => {
          if (next === 0) return [false, false, false, false];
          const copy = [...prev];
          copy[v] = true;
          return copy;
        });
        return next;
      });
    }, 1600);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {SECURE.map(({ icon: Icon, label }, i) => {
        const isActive = !reduce && active === i;
        const isDone = !reduce && verified[i];
        return (
          <motion.div
            key={label}
            className="relative flex flex-col items-center gap-2 overflow-hidden rounded-xl px-3 py-4"
            style={glass}
            animate={{
              y: isActive ? -4 : 0,
              boxShadow: isActive
                ? "0 14px 28px -10px rgba(234,88,12,0.28), 0 2px 6px rgba(17,17,17,0.05), inset 0 1px 0 rgba(255,255,255,1)"
                : "0 8px 20px -8px rgba(60,50,90,0.14), 0 2px 6px rgba(17,17,17,0.04), inset 0 1px 0 rgba(255,255,255,1)",
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* scan line sweeping across the active tile */}
            {isActive && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-[46%]"
                style={{
                  background:
                    "linear-gradient(100deg, rgba(251,146,60,0) 0%, rgba(251,146,60,0.22) 50%, rgba(251,146,60,0) 100%)",
                }}
                initial={{ left: "-50%" }}
                animate={{ left: "105%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
            )}
            <span className="relative grid h-9 w-9 place-items-center">
              {/* icon crossfades into a green verified check once scanned */}
              <AnimatePresence mode="wait" initial={false}>
                {isDone ? (
                  <motion.span
                    key="check"
                    className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-600"
                    initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  >
                    <ShieldCheck className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="icon"
                    className="grid h-9 w-9 place-items-center rounded-full bg-orange-100 text-orange-600"
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span
              className={`text-[12.5px] font-semibold transition-colors duration-300 ${
                isDone ? "text-emerald-700" : "text-neutral-700"
              }`}
            >
              {label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
