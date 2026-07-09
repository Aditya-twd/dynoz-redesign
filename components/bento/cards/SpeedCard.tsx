"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { BentoCard } from "../components/BentoCard";
import { Speedometer } from "../components/Speedometer";
import { BoltIcon, TrendUpIcon, ClockIcon } from "../components/icons";

/* counts 0 → target when scrolled into view */
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(reduce ? target : 0);
  useEffect(() => {
    if (reduce || !inView) return;
    const start = performance.now();
    const dur = 1200;
    let raf: number;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, target]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

interface Metric {
  icon: ReactNode;
  tint: string;
  value: ReactNode;
  label: string;
}

const METRICS: Metric[] = [
  {
    icon: <BoltIcon className="h-4 w-4 text-[#F97316]" />,
    tint: "bg-[#FEEEE2]",
    value: "<2s",
    label: "Response Time",
  },
  {
    icon: <TrendUpIcon className="h-4 w-4 text-[#F43F5E]" />,
    tint: "bg-[#FEE7EC]",
    value: <CountUp target={98} suffix="%+" />,
    label: "Query Resolution",
  },
  {
    icon: <ClockIcon className="h-4 w-4 text-[#7C5CE0]" />,
    tint: "bg-[#EFEAFC]",
    value: "24/7",
    label: "AI Availability",
  },
];

export function SpeedCard() {
  return (
    <BentoCard className="min-h-[420px] md:col-span-2 xl:col-span-6" delay={0.24}>
      <div className="relative flex h-full flex-col">
        {/* lightning icon */}
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-[#EDE6FB] bg-gradient-to-b from-[#F6F1FE] to-white shadow-[0_8px_18px_rgba(109,59,212,0.10)]">
          <BoltIcon className="h-5 w-5 text-[#6D3BD4]" />
        </span>

        {/* speedometer artwork — right side */}
        <div className="pointer-events-none absolute -top-6 right-0 h-[300px] w-[62%] max-w-[420px] sm:-right-2">
          <Speedometer />
        </div>

        {/* headline + copy */}
        <div className="mt-auto max-w-[440px] pt-8">
          <h3 className="text-[28px] font-bold leading-tight tracking-tight text-[#1B1834]">
            Built for Speed, Always On
          </h3>
          <p className="mt-3 max-w-[380px] text-[15px] leading-relaxed text-[#807E90]">
            Respond in under 2 seconds, handle thousands of conversations at once
            without breaking a sweat
          </p>
        </div>

        {/* metrics */}
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
          {METRICS.map((m) => (
            <div key={m.label} className="flex items-center gap-2.5">
              <span className={`grid h-9 w-9 place-items-center rounded-full ${m.tint}`}>
                {m.icon}
              </span>
              <div className="leading-tight">
                <p className="text-[17px] font-bold text-[#1B1834]">{m.value}</p>
                <p className="text-[12px] font-medium text-[#9B99A8]">{m.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
