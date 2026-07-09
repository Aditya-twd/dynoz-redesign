"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { BentoCard } from "../components/BentoCard";
import { CheckIcon, ChatIcon, AsteriskIcon, PlusIcon, SparkIcon } from "../components/icons";

interface Integration {
  name: string;
  icon: ReactNode;
  tint: string;
}

const INTEGRATIONS: Integration[] = [
  { name: "OPERA PMS", icon: <ChatIcon className="h-4 w-4 text-[#3B82F6]" />, tint: "bg-[#EAF2FE]" },
  { name: "STAAH", icon: <AsteriskIcon className="h-4 w-4 text-[#8B5CF6]" />, tint: "bg-[#F0EBFC]" },
  { name: "ZAPIER", icon: <SparkIcon className="h-4 w-4 text-[#F97316]" />, tint: "bg-[#FEEEE2]" },
];

export function IntegrationsCard() {
  const reduce = useReducedMotion();
  // a sync pass travels row to row: Syncing… -> Connected, then the next row
  const [syncing, setSyncing] = useState(-1);
  useEffect(() => {
    if (reduce) return;
    let row = 0;
    const t = setInterval(() => {
      setSyncing((v) => {
        if (v === -1) {
          const next = row;
          row = (row + 1) % INTEGRATIONS.length;
          return next;
        }
        return -1; // finish the sync, show Connected again
      });
    }, 1400);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <BentoCard className="min-h-[420px] md:col-span-1 xl:col-span-3" delay={0.16}>
      {/* integration rows — live sync status */}
      <div className="space-y-2.5">
        {INTEGRATIONS.map((it, i) => {
          const isSyncing = syncing === i;
          return (
            <motion.div
              key={it.name}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="flex items-center justify-between rounded-2xl border border-[#F0F0F3] bg-white px-3 py-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-center gap-2.5">
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${it.tint}`}>
                  {it.icon}
                </span>
                <span className="text-[13px] font-semibold tracking-wide text-[#2A2740]">
                  {it.name}
                </span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                {isSyncing ? (
                  <motion.div
                    key="syncing"
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[12px] font-medium text-[#F59E0B]">Syncing</span>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-[2px] border-[#F59E0B] border-t-transparent" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="connected"
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-[12px] font-medium text-[#9B99A8]">Connected</span>
                    <motion.span
                      className="grid h-4 w-4 place-items-center rounded-full bg-[#22C55E]"
                      initial={reduce ? false : { scale: 0.4 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    >
                      <CheckIcon className="h-2.5 w-2.5 text-white" />
                    </motion.span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* and more */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <motion.span
          className="grid h-8 w-8 place-items-center rounded-full bg-[#7C5CE0] shadow-[0_8px_18px_rgba(124,92,224,0.35)]"
          animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <PlusIcon className="h-4 w-4 text-white" />
        </motion.span>
        <span className="text-[13px] font-semibold text-[#7C5CE0]">and more</span>
      </div>

      <div className="mt-auto pt-5">
        <h3 className="text-[24px] font-bold leading-tight tracking-tight text-[#1B1834]">
          50+ Integrations
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#807E90]">
          Seamlessly connects with your hotel systems and tools to keep
          everything in sync
        </p>
      </div>
    </BentoCard>
  );
}
