"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BentoCard } from "../components/BentoCard";
import { AIOrb } from "../components/AIOrb";

/* the hospitality knowledge the model is trained on — cycles under the orb */
const TOPICS = [
  "Check-in & check-out policies",
  "Room upgrades & upsells",
  "Local recommendations",
  "Housekeeping requests",
  "Loyalty programs",
  "Cancellation handling",
];

export function HotelTrainedCard() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % TOPICS.length), 2300);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <BentoCard className="min-h-[420px] md:col-span-1 xl:col-span-3" delay={0.08}>
      <h3 className="text-[24px] font-bold leading-tight tracking-tight text-[#1B1834]">
        Hotel-Trained AI
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-[#807E90]">
        Built specifically for hotels with deep domain training on hospitality
        workflows, policies and guest expectations
      </p>

      <div className="mt-auto flex flex-col items-center pt-4">
        <AIOrb />
        {/* the orb "thinks about" its training topics */}
        <div className="mt-4 grid h-8 place-items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={i}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="whitespace-nowrap rounded-full border border-[#EDE6FB] bg-[#F6F1FE] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#6D3BD4]"
            >
              {TOPICS[i]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </BentoCard>
  );
}
