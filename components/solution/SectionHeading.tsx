"use client";

import { motion } from "motion/react";
import { fadeUp, stagger } from "./motion";

export default function SectionHeading() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className="flex flex-col items-center text-center"
    >
      <motion.span
        variants={fadeUp}
        className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-neutral-600 shadow-row"
      >
        <span className="relative flex h-2 w-2 items-center justify-center">
          <span className="absolute h-2 w-2 rounded-full bg-blue-500/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
        </span>
        Solution
      </motion.span>

      <motion.h2
        variants={fadeUp}
        className="mt-7 text-[38px] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[50px] lg:text-[56px] lg:leading-[0.98] lg:tracking-[-0.04em] xl:text-[64px]"
      >
        <span className="lg:block">Deliver exceptional guest experiences,</span>{" "}
        <span className="lg:block">scale your hospitality operations</span>
      </motion.h2>

      <motion.p
        variants={fadeUp}
        className="mt-6 max-w-[700px] text-[17px] leading-relaxed text-neutral-500 sm:text-[20px]"
      >
        Seamlessly integrate with the tools you already use and automate every
        interaction across the guest journey
      </motion.p>
    </motion.div>
  );
}
