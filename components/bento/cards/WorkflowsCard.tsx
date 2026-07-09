"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { BentoCard } from "../components/BentoCard";
import { CheckIcon, BadgeCheckIcon } from "../components/icons";

const STEPS = ["Booking Confirmed", "Guest Notified", "Room Assigned", "Housekeeping Alert"];

export function WorkflowsCard() {
  const reduce = useReducedMotion();
  // steps complete one by one, hold, then the workflow restarts
  const [done, setDone] = useState(reduce ? STEPS.length : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      setDone((v) => (v >= STEPS.length + 1 ? 0 : v + 1));
    }, 1100);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <BentoCard className="min-h-[420px] md:col-span-1 xl:col-span-3" delay={0.16}>
      <h3 className="text-[24px] font-bold leading-[1.15] tracking-tight text-[#1B1834]">
        Automated
        <br />
        Workflows
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#807E90]">
        From booking to checkout, Dynoz automates repetitive tasks so your team
        can focus on what matters
      </p>

      {/* checklist card — steps tick themselves live */}
      <div className="relative mt-auto pt-6">
        <motion.div
          className="relative rounded-2xl border border-[#F0F0F3] bg-white p-4 shadow-[0_16px_36px_rgba(0,0,0,0.07)]"
          animate={reduce ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ul className="space-y-2.5">
            {STEPS.map((s, i) => {
              const isDone = i < done;
              const isActive = i === done && !reduce;
              return (
                <li key={s} className="flex items-center gap-2.5">
                  <motion.span
                    className="grid h-4 w-4 place-items-center rounded-full"
                    animate={{
                      backgroundColor: isDone ? "#22C55E" : "#E7E6EE",
                      scale: isDone ? 1 : 0.92,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  >
                    {isDone ? (
                      <motion.span
                        initial={reduce ? false : { scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 420, damping: 20 }}
                      >
                        <CheckIcon className="h-2.5 w-2.5 text-white" />
                      </motion.span>
                    ) : isActive ? (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
                    ) : null}
                  </motion.span>
                  <span
                    className={`text-[13px] font-medium transition-colors duration-300 ${
                      isDone ? "text-[#4A4860]" : isActive ? "text-[#2A2740]" : "text-[#B7B5C2]"
                    }`}
                  >
                    {s}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* floating success badge — lights up when the run completes */}
          <motion.div
            className="absolute -right-3 -top-4"
            animate={
              reduce
                ? undefined
                : done >= STEPS.length
                ? { y: 0, rotate: 0, scale: [1, 1.18, 1], opacity: 1 }
                : { y: [0, -4, 0], rotate: [-4, 2, -4], scale: 1, opacity: 0.35 }
            }
            transition={
              done >= STEPS.length
                ? { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <span className="grid h-11 w-11 place-items-center drop-shadow-[0_10px_20px_rgba(249,115,22,0.35)]">
              <BadgeCheckIcon className="h-11 w-11 text-[#FB923C]" />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </BentoCard>
  );
}
