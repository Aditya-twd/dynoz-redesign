"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Loader2, Phone } from "lucide-react";

const BAR_HEIGHTS = [7, 12, 17, 22, 17, 12, 7];

/** What actually flows through Dynoz — a guest's words in, a system action out */
const FLOWS = [
  {
    industry: "Hospitals",
    quote: "I need to move my appointment to next week",
    action: "Visit rebooked in the scheduler",
  },
  {
    industry: "Restaurants",
    quote: "Table for six at 8 tonight, one wheelchair",
    action: "Reservation added to tonight's book",
  },
  {
    industry: "OTAs",
    quote: "Where is the refund for my cancelled stay",
    action: "Refund traced and confirmed to the guest",
  },
  {
    industry: "Airports",
    quote: "I just missed my connecting flight",
    action: "Rebooked on the next departure",
  },
  {
    industry: "Hotels",
    quote: "Can I get a late checkout tomorrow",
    action: "Checkout moved to 2 pm in the PMS",
  },
];

const CYCLE_MS = 4600;
// choreography inside one cycle, in seconds
const T_PULSE_IN = 0.5;
const T_CORE = 1.1;
const T_PULSE_OUT = 1.5;
const T_DONE = 2.1;

/** short wire between stations with a travelling call pulse */
function Wire({ cycleKey, delay, reduce }: { cycleKey: number; delay: number; reduce: boolean }) {
  return (
    <div aria-hidden className="relative hidden h-px w-12 shrink-0 bg-[#d5d5da] sm:block">
      {!reduce && (
        <motion.span
          key={cycleKey}
          className="absolute top-1/2 h-[6px] w-[6px] -translate-y-1/2 rounded-full bg-[#9d5bb5]"
          initial={{ x: -2, opacity: 0 }}
          animate={{ x: 44, opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.6, ease: "easeIn", delay }}
        />
      )}
    </div>
  );
}

/**
 * The hub where the hero lines converge — it shows the actual work:
 * a guest's sentence arrives on the left, passes through the Dynoz
 * voice core, and lands on the right as a completed action in the
 * business's own system, cycling through all five industries.
 */
export function LiveCallBadge() {
  const reduce = useReducedMotion() ?? false;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % FLOWS.length), CYCLE_MS);
    return () => clearInterval(t);
  }, [reduce]);

  const flow = FLOWS[idx];

  return (
    <div className="relative flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center gap-4 rounded-[26px] bg-white px-6 py-5 sm:flex-row sm:gap-0"
        style={{
          boxShadow:
            "9px 9px 24px rgba(176,172,192,0.5), -9px -9px 24px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
        }}
      >
        {/* station 1 — the guest on the phone */}
        <div className="flex h-[92px] w-[236px] shrink-0 flex-col rounded-2xl bg-[#efeff3] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <Phone size={12} strokeWidth={2.4} className="text-[#6e6e78]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6e6e78]">
              Guest calling
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={flow.industry}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#51525a]"
              >
                {flow.industry}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="mt-1.5 flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={flow.industry}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="text-[13.5px] font-semibold leading-snug text-[#1a1a2e]"
              >
                &ldquo;{flow.quote}&rdquo;
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <Wire cycleKey={idx} delay={T_PULSE_IN} reduce={reduce} />

        {/* station 2 — the Dynoz voice core */}
        <div className="flex shrink-0 flex-col items-center gap-1.5 px-1">
          <div className="relative flex h-[54px] w-[54px] items-center justify-center rounded-[16px] bg-gradient-to-b from-[#2a2a42] to-[#1a1a2e] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_rgba(26,26,46,0.35)]">
            {/* ripple as the call passes through */}
            {!reduce && (
              <motion.span
                key={idx}
                aria-hidden
                className="absolute inset-0 rounded-[16px] border-2 border-[#9d5bb5]"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 1.4, opacity: [0, 0.55, 0] }}
                transition={{ duration: 0.8, ease: "easeOut", delay: T_CORE }}
              />
            )}
            <div className="flex items-end gap-[3px]" aria-hidden="true">
              {BAR_HEIGHTS.map((h, i) => (
                <motion.span
                  key={i}
                  className="w-[3px] rounded-full bg-white"
                  animate={reduce ? undefined : { height: [h * 0.45, h, h * 0.45] }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.12,
                  }}
                  style={{ height: h }}
                />
              ))}
            </div>
          </div>
          <span
            className="text-[11px] font-bold tracking-[0.14em] text-[#1a1a2e]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            DYNOZ
          </span>
        </div>

        <Wire cycleKey={idx} delay={T_PULSE_OUT} reduce={reduce} />

        {/* station 3 — the action landing in the business's system */}
        <div className="relative flex h-[92px] w-[236px] shrink-0 flex-col rounded-2xl bg-[#efeff3] px-4 py-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6e6e78]">
            In your system
          </span>
          <div className="relative mt-1.5 flex-1">
            <AnimatePresence mode="wait">
              <motion.div key={flow.industry} className="absolute inset-0" exit={{ opacity: 0 }}>
                {/* working state, then the completed action */}
                {!reduce && (
                  <motion.div
                    className="absolute inset-0 flex items-center gap-1.5"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.2, delay: T_DONE }}
                  >
                    <Loader2 size={13} className="animate-spin text-[#9a9aa4]" />
                    <span className="text-[13px] font-medium text-[#9a9aa4]">
                      Dynoz is handling it
                    </span>
                  </motion.div>
                )}
                <motion.div
                  className="absolute inset-0 flex items-start gap-2"
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : T_DONE }}
                >
                  <span className="mt-[1px] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full bg-emerald-500">
                    <Check size={11} strokeWidth={3} className="text-white" />
                  </span>
                  <span className="text-[13.5px] font-semibold leading-snug text-[#1a1a2e]">
                    {flow.action}
                  </span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* simple connector tail on mobile — desktop uses the SVG wires */}
      <div
        aria-hidden="true"
        className="h-16 w-px bg-gradient-to-b from-[#b6b7b5] to-transparent sm:h-20 lg:hidden"
      />
    </div>
  );
}
