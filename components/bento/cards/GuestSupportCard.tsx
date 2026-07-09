"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { BentoCard } from "../components/BentoCard";
import { Avatar } from "../components/Avatar";
import { WhatsAppIcon, MailIcon, DotsIcon } from "../components/icons";

interface Convo {
  icon: ReactNode;
  title: string;
  sub: string;
}

const CONVOS: Convo[] = [
  {
    icon: <Avatar className="h-9 w-9" />,
    title: "New Booking",
    sub: "2 Guests, May 24 – May 26",
  },
  {
    icon: (
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]">
        <WhatsAppIcon className="h-5 w-5 text-white" />
      </span>
    ),
    title: "Late Check-in Request",
    sub: "Arriving around 11 PM",
  },
  {
    icon: (
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EFEAFC]">
        <MailIcon className="h-5 w-5 text-[#7C5CE0]" />
      </span>
    ),
    title: "Extra Pillow Request",
    sub: "Room 302",
  },
  {
    icon: (
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366]">
        <WhatsAppIcon className="h-5 w-5 text-white" />
      </span>
    ),
    title: "Airport Pickup",
    sub: "Flight lands 9:40 AM",
  },
  {
    icon: (
      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EFEAFC]">
        <MailIcon className="h-5 w-5 text-[#7C5CE0]" />
      </span>
    ),
    title: "Spa Reservation",
    sub: "Couples massage, 5 PM",
  },
];

export function GuestSupportCard() {
  const reduce = useReducedMotion();
  // live inbox — a new conversation slides in on top every few seconds
  const [tick, setTick] = useState(2);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTick((v) => v + 1), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const rows = [0, 1, 2].map((o) => {
    const n = tick - o;
    return { n, c: CONVOS[((n % CONVOS.length) + CONVOS.length) % CONVOS.length] };
  });

  return (
    <BentoCard className="min-h-[420px] md:col-span-1 xl:col-span-3" delay={0.08}>
      <div className="space-y-2.5">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map(({ n, c }) => (
            <motion.div
              key={n}
              layout
              initial={reduce ? false : { opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 rounded-2xl border border-[#F0F0F3] bg-white px-3 py-2.5 shadow-[0_10px_24px_rgba(0,0,0,0.05)]"
            >
              <div className="shrink-0">{c.icon}</div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-[#2A2740]">{c.title}</p>
                <p className="truncate text-[12px] text-[#9B99A8]">{c.sub}</p>
              </div>
              {/* freshest row gets a "new" pulse dot */}
              {n === tick && !reduce && (
                <span className="relative ml-auto flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="flex justify-center pt-0.5">
          <span className="grid h-8 w-12 place-items-center rounded-full border border-[#F0F0F3] bg-white shadow-[0_8px_18px_rgba(0,0,0,0.05)]">
            <DotsIcon className="h-4 w-4 text-[#B7B5C2]" />
          </span>
        </div>
      </div>

      <div className="mt-auto pt-6">
        <h3 className="text-[24px] font-bold leading-tight tracking-tight text-[#1B1834]">
          24/7 Guest Support
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#807E90]">
          Instantly respond to guest inquiries across calls, WhatsApp, chat and
          email
        </p>
      </div>
    </BentoCard>
  );
}
