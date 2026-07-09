"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import {
  Building2,
  Clock,
  Globe,
  Infinity as InfinityIcon,
  Lock,
  Settings,
  ShieldCheck,
} from "lucide-react";

import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import CenterPill from "./CenterPill";
import Connectors from "./Connectors";
import BottomCard from "./BottomCard";
import { GreetingCycler, LiveOpsFeed, SecureGrid } from "./CardVisuals";
import { fadeUp, stagger } from "./motion";

export default function SolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const leftCard0 = useRef<HTMLDivElement>(null);
  const leftCard1 = useRef<HTMLDivElement>(null);
  const rightCard0 = useRef<HTMLDivElement>(null);
  const rightCard1 = useRef<HTMLDivElement>(null);
  const bottomCard0 = useRef<HTMLDivElement>(null);
  const bottomCard1 = useRef<HTMLDivElement>(null);
  const bottomCard2 = useRef<HTMLDivElement>(null);

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className="relative mx-auto w-full max-w-[1440px] px-4 lg:px-0"
    >
      {/* top edge square + borderless so it fuses seamlessly with the dashboard above */}
      <div className="relative rounded-b-3xl border-x border-b border-white/70 bg-white px-6 py-12 shadow-section sm:px-10 sm:py-14 lg:rounded-b-[40px] lg:p-16">
        <SectionHeading />

        {/* ================= Architecture diagram ================= */}
        <div ref={containerRef} className="relative mt-14 lg:mt-20">
          <Connectors
            refs={{
              container: containerRef,
              pill: pillRef,
              leftCards: [leftCard0, leftCard1],
              rightCards: [rightCard0, rightCard1],
              bottomCards: [bottomCard0, bottomCard1, bottomCard2],
            }}
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-20"
          >
            {/* Left cards */}
            <div className="flex flex-col items-center gap-8 md:items-end lg:items-start">
              <FeatureCard
                ref={leftCard0}
                icon={InfinityIcon}
                title="Concurrent Calls"
                description="Unlimited simultaneous conversations"
                iconTint="bg-violet-100 text-violet-600"
              />
              <FeatureCard
                ref={leftCard1}
                icon={Clock}
                title="0s Hold Time"
                description="Every guest answered instantly"
                iconTint="bg-green-100 text-green-600"
              />
            </div>

            {/* Center pill */}
            <div className="flex justify-center md:col-span-2 lg:col-span-1">
              <CenterPill ref={pillRef} />
            </div>

            {/* Right cards */}
            <div className="flex flex-col items-center gap-8 md:col-span-2 md:flex-row md:justify-center lg:col-span-1 lg:flex-col lg:items-end">
              <FeatureCard
                ref={rightCard0}
                icon={Settings}
                title="Operational Efficiency"
                description="Repetitive work, automated"
                iconTint="bg-orange-100 text-orange-500"
              />
              <FeatureCard
                ref={rightCard1}
                icon={Building2}
                title="Multi-property Ready"
                description="One hotel or thousands, one layer"
                iconTint="bg-blue-100 text-blue-600"
              />
            </div>
          </motion.div>

          {/* ================= Bottom cards ================= */}
          <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-28 lg:grid-cols-3">
            <BottomCard
              ref={bottomCard0}
              icon={Globe}
              iconTint="bg-white text-violet-500"
              title={
                <>
                  Every guest,
                  <br />
                  every property
                </>
              }
              description="One consistent experience in every language"
              tintClass="bg-gradient-to-b from-violet-50/70 via-violet-100/60 to-violet-200/80"
            >
              <GreetingCycler />
            </BottomCard>

            <BottomCard
              ref={bottomCard1}
              icon={ShieldCheck}
              iconTint="bg-white text-blue-500"
              badge="02"
              title="Operational Efficiency"
              description="Guest operations, handled as they happen"
              tintClass="bg-gradient-to-b from-blue-50/60 via-blue-100/50 to-blue-200/80"
            >
              <LiveOpsFeed />
            </BottomCard>

            <BottomCard
              ref={bottomCard2}
              icon={Lock}
              iconTint="bg-white text-orange-500"
              badge="03"
              title="Enterprise Ready"
              description="Security that scales with your brand"
              tintClass="bg-gradient-to-b from-orange-50/70 via-orange-100/50 to-orange-200/80"
            >
              <SecureGrid />
            </BottomCard>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
