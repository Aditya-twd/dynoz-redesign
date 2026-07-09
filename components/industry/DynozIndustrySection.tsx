"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BedDouble,
  Globe,
  Plane,
  Stethoscope,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./components/Reveal";
import IndustryRoiCalculator from "./IndustryRoiCalculator";
import { LiveCallBadge } from "./components/LiveCallBadge";
import { HospitalsPanel } from "./industries/HospitalsPanel";
import { RestaurantsPanel } from "./industries/RestaurantsPanel";
import { OTAsPanel } from "./industries/OTAsPanel";
import { AirportsPanel } from "./industries/AirportsPanel";
import { HotelsPanel } from "./industries/HotelsPanel";

interface IndustryRow {
  id: string;
  title: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  panel: React.ReactNode;
}

const INDUSTRIES: IndustryRow[] = [
  {
    id: "hospitals",
    title: "Hospitals",
    icon: Stethoscope,
    image: "/industries/hospital-photo.jpg",
    imageAlt: "Hospital ward with a row of made-up patient beds",
    panel: <HospitalsPanel />,
  },
  {
    id: "restaurants",
    title: "Restaurants",
    icon: UtensilsCrossed,
    image: "/industries/restaurant-photo.jpg",
    imageAlt: "Upscale restaurant dining room set for service",
    panel: <RestaurantsPanel />,
  },
  {
    id: "otas",
    title: "OTAs",
    icon: Globe,
    image: "/industries/ota-photo.jpg",
    imageAlt: "Aerial view of an island resort with overwater villas",
    panel: <OTAsPanel />,
  },
  {
    id: "airports",
    title: "Airports",
    icon: Plane,
    image: "/industries/airport-photo.jpg",
    imageAlt: "Airliner landing over an airport runway",
    panel: <AirportsPanel />,
  },
  {
    id: "hotels",
    title: "Hotels",
    icon: BedDouble,
    image: "/industries/hotel-photo.jpg",
    imageAlt: "Warmly lit hotel room with a made king bed",
    panel: <HotelsPanel />,
  },
];

const ROTATE_MS = 7000;

/**
 * Dynoz industries — one AI voice platform, five industries, presented
 * as a single console: the Live Call chip feeds a tabbed stage that
 * pairs each industry's photo with its live operations widget. Tabs
 * auto-rotate until the visitor takes over.
 */
export default function DynozIndustrySection() {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const [auto, setAuto] = useState(true);

  // auto-rotate through the industries until the user picks one
  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => {
      setActiveId((cur) => {
        const i = INDUSTRIES.findIndex((x) => x.id === cur);
        return INDUSTRIES[(i + 1) % INDUSTRIES.length].id;
      });
    }, ROTATE_MS);
    return () => clearInterval(t);
  }, [auto, reduce]);

  // the five hero cards select a tab from outside
  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent).detail;
      if (typeof id === "string" && INDUSTRIES.some((x) => x.id === id)) {
        setActiveId(id);
        setAuto(false);
      }
    };
    window.addEventListener("dynoz-industry", onPick);
    return () => window.removeEventListener("dynoz-industry", onPick);
  }, []);

  const active = INDUSTRIES.find((x) => x.id === activeId)!;

  return (
    <section
      id="industries"
      className="relative w-full overflow-hidden antialiased"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-24 lg:pb-32">
        {/* live call anchor — meets the hero lines' common point */}
        <div className="flex justify-center">
          <LiveCallBadge />
        </div>

        {/* short wire from the badge down into the console */}
        <div aria-hidden className="hidden justify-center lg:flex">
          <svg width="4" height="56" viewBox="0 0 4 56" fill="none">
            <motion.line
              x1="2"
              y1="0"
              x2="2"
              y2="56"
              stroke="#b6b7b5"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            {!reduce && (
              <motion.line
                x1="2"
                y1="0"
                x2="2"
                y2="56"
                stroke="#9d5bb5"
                strokeWidth="2.6"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="14 86"
                initial={{ strokeDashoffset: 100 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              />
            )}
          </svg>
        </div>

        {/* industry tabs — same language as the ROI calculator below */}
        <Reveal className="mt-8 flex justify-center lg:mt-0">
          <div
            className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white p-1.5"
            style={{
              boxShadow:
                "6px 6px 14px rgba(176,172,192,0.5), -6px -6px 14px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
            }}
          >
            {INDUSTRIES.map((ind) => {
              const isActive = ind.id === activeId;
              return (
                <motion.button
                  key={ind.id}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setActiveId(ind.id);
                    setAuto(false);
                  }}
                  className={`relative flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-[14.5px] font-semibold transition-colors duration-200 ${
                    isActive ? "text-white" : "text-[#6e6e78] hover:text-[#1a1a2e]"
                  }`}
                  style={isActive ? { background: "#1a1a2e" } : undefined}
                >
                  <ind.icon size={16} strokeWidth={2} />
                  {ind.title}
                  {/* auto-rotate progress along the active tab's base */}
                  {isActive && auto && !reduce && (
                    <motion.span
                      key={activeId}
                      aria-hidden
                      className="absolute bottom-0 left-0 h-[2.5px] rounded-full bg-white/45"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </Reveal>

        {/* console stage — photo and live widget composed in one panel */}
        <Reveal delay={0.08} className="mt-10">
          <div
            className="relative rounded-[32px] bg-white p-4 sm:p-6"
            style={{
              border: "1px solid rgba(176,172,192,0.4)",
              boxShadow:
                "10px 10px 26px rgba(176,172,192,0.55), -10px -10px 26px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.5)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12"
              >
                {/* photo */}
                <div className="relative h-[260px] overflow-hidden rounded-[22px] sm:h-[340px] lg:h-[440px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-black/10" />
                  {/* identity chip */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 backdrop-blur-md">
                    <active.icon size={15} strokeWidth={2.2} className="text-[#1a1a2e]" />
                    <span className="text-[13.5px] font-semibold text-[#1a1a2e]">{active.title}</span>
                  </div>
                </div>

                {/* live widget */}
                <div className="flex flex-col justify-center py-2 pr-1 lg:py-6">
                  <h3 className="text-[30px] font-bold leading-tight tracking-[-0.02em] text-[#1a1a2e] sm:text-[34px]">
                    {active.title}
                  </h3>
                  <div className="mt-4">{active.panel}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* ROI calculator — 5 industry modes */}
        <Reveal>
          <IndustryRoiCalculator />
        </Reveal>
      </div>
    </section>
  );
}
