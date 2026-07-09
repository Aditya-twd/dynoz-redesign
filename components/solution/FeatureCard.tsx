"use client";

import { forwardRef } from "react";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { fadeUp, hoverLift } from "./motion";

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** tailwind classes for the icon circle, e.g. "bg-violet-100 text-violet-600" */
  iconTint: string;
}

const FeatureCard = forwardRef<HTMLDivElement, FeatureCardProps>(
  function FeatureCard({ icon: Icon, title, description, iconTint }, ref) {
    return (
      <motion.div
        ref={ref}
        variants={fadeUp}
        whileHover={hoverLift}
        className="flex w-full max-w-[400px] items-start gap-5 rounded-card border border-hairline/80 bg-white p-6 shadow-card transition-shadow duration-[250ms] hover:shadow-card-hover"
      >
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${iconTint}`}
        >
          <Icon className="h-6 w-6" strokeWidth={2} />
        </span>
        <span className="min-w-0">
          <span className="block text-[16px] font-semibold tracking-[-0.01em] text-ink">
            {title}
          </span>
          <span className="mt-1 block text-[14px] leading-relaxed text-neutral-500">
            {description}
          </span>
        </span>
      </motion.div>
    );
  }
);

export default FeatureCard;
