"use client";

import { forwardRef, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export interface BottomCardProps {
  icon: LucideIcon;
  /** tailwind classes for the icon circle */
  iconTint: string;
  badge?: string;
  title: ReactNode;
  description: string;
  /** subtle tint gradient laid over the white card */
  tintClass?: string;
  children: ReactNode;
}

/* Plain div (no motion transforms) — a transform/will-change on the card would
   create a stacking context and trap the info tiles below the section's
   progressive blur. Kept static so the z-30 tiles can rise above it. */
const BottomCard = forwardRef<HTMLDivElement, BottomCardProps>(
  function BottomCard(
    { icon: Icon, iconTint, badge, title, description, tintClass, children },
    ref
  ) {
    return (
      <div
        ref={ref}
        className="relative flex min-h-[460px] flex-col rounded-big border border-hairline/80 bg-white p-7 shadow-big transition-shadow duration-[250ms] hover:shadow-big-hover sm:p-8"
      >
        {tintClass && (
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 overflow-hidden rounded-big ${tintClass}`}
          />
        )}

        <div className="relative flex items-start justify-between">
          <span
            className={`flex h-14 w-14 items-center justify-center rounded-full border border-white/60 shadow-row ${iconTint}`}
          >
            <Icon className="h-6 w-6" strokeWidth={2} />
          </span>
          {badge && (
            <span className="rounded-full border border-hairline bg-white px-3.5 py-1 text-[12px] font-semibold tracking-wide text-neutral-400 shadow-row">
              {badge}
            </span>
          )}
        </div>

        <h3 className="relative mt-6 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-ink">
          {title}
        </h3>
        <p className="relative mt-3 max-w-[320px] text-[15px] leading-relaxed text-neutral-500">
          {description}
        </p>

        {/* z-30 lifts the info tiles above the section's z-20 progressive blur,
            so they stay crisp while the card behind them blurs */}
        <div className="relative z-30 mt-auto pt-7">{children}</div>
      </div>
    );
  }
);

export default BottomCard;
