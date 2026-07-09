"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BentoCard } from "../components/BentoCard";
import { DynozLogo } from "../components/DynozLogo";
import { PerformanceWave } from "../components/PerformanceWave";

export function VoiceAgentsCard() {
  const reduce = useReducedMotion();
  // live booking counter ticking up over the performance wave
  const [bookings, setBookings] = useState(1248);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setBookings((v) => v + 1), 3200);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <BentoCard className="min-h-[420px] md:col-span-2 xl:col-span-6" delay={0}>
      <div className="flex items-start justify-between">
        <DynozLogo className="h-8 w-8" />
        {/* live counter chip */}
        <span className="flex items-center gap-2 rounded-full border border-[#F0F0F3] bg-white px-3.5 py-1.5 shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
          <span className="relative flex h-2 w-2">
            {!reduce && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          <span className="text-[13px] font-semibold tabular-nums text-[#2A2740]">
            {bookings.toLocaleString("en-US")}
          </span>
          <span className="text-[12px] font-medium text-[#9B99A8]">bookings this week</span>
        </span>
      </div>

      {/* flowing performance graph fills the upper portion */}
      <div className="relative mt-1 h-[220px]">
        <PerformanceWave />
      </div>

      <div className="mt-auto pt-2">
        <h3 className="text-[32px] font-bold leading-[1.15] tracking-tight text-[#1B1834]">
          AI Voice Agents, Maximum Bookings
        </h3>
        <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#807E90]">
          Handle calls, chats and messages 24/7, answer instantly, book more
          rooms and never miss a guest
        </p>
      </div>
    </BentoCard>
  );
}
