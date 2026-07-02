"use client";

import { useState, useEffect } from "react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Meteors } from "@/components/meteors";
import {
  Phone,
  Calendar,
  RefreshCw,
  Globe,
  BarChart3,
  Plus,
  Play,
  ArrowRight,
  ArrowUpRight,
  Search,
  Bell,
  Home,
  Settings,
  User,
  ChevronDown,
  CalendarPlus,
  CheckCircle2,
} from "lucide-react";

const VIOLET = "#6d5cf6";
const VIOLET_SOFT = "#efedfd";

/* ---------- Logo (Dynoz mark + wordmark) ---------- */
function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dynoz-logo.png" alt="Dynoz" style={{ height: 30, width: "auto", display: "block" }} />
      <span className="text-[28px] font-bold leading-none text-[#0a0a0a]" style={{ letterSpacing: "0.02em", fontFamily: "'Bricolage Grotesque', sans-serif" }}>
        DYNOZ
      </span>
    </div>
  );
}

/* ---------- Navbar (transparent at top, floating pill on scroll — main's pattern) ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Product" },
    { label: "Solutions", chevron: true },
    { label: "Integrations" },
    { label: "Pricing" },
    { label: "Resources", chevron: true },
  ];

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <div
        className="flex justify-center transition-all duration-300 ease-out"
        style={{ paddingTop: scrolled ? 12 : 0, paddingLeft: scrolled ? 12 : 0, paddingRight: scrolled ? 12 : 0 }}
      >
        <nav
          className={`w-full flex items-center justify-between transition-all duration-300 ease-out border ${
            scrolled
              ? "px-6 rounded-full bg-white/70 backdrop-blur-xl backdrop-saturate-150 border-white/60 shadow-[0_8px_32px_rgba(30,20,80,0.10)]"
              : "px-5 lg:px-8 bg-transparent border-transparent"
          }`}
          style={{ maxWidth: scrolled ? 1160 : "100%", height: scrolled ? 62 : 78, fontFamily: "'Inter', sans-serif" }}
        >
          <Logo />

          <div className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <a key={l.label} href="#" className="inline-flex items-center gap-1 text-[15px] font-medium text-gray-700 transition-colors hover:text-black">
                {l.label}
                {l.chevron && <ChevronDown size={15} className="text-gray-400" />}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <HoverBorderGradient
              as="button"
              containerClassName="rounded-full"
              className="group inline-flex items-center gap-1.5 px-[18px] py-2 text-[14px] font-medium"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.01em", background: "#131217" }}
            >
              Book a Demo
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </HoverBorderGradient>
          </div>
        </nav>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="px-6 pt-2 text-center">
      {/* badge — main site's "New · Built for hospitality" */}
      <span
        className="inline-flex items-center gap-2 rounded-full border border-[#e4e1fb] bg-white px-3 py-1.5 text-[13px] font-medium"
        style={{ fontFamily: "'Inter', sans-serif", boxShadow: "0 1px 4px rgba(30,20,80,0.06)" }}
      >
        <span
          className="rounded px-1.5 py-0.5 text-[11px] font-bold text-white"
          style={{ background: "#131217", letterSpacing: "0.05em" }}
        >
          NEW
        </span>
        <span className="text-gray-600">Built for hospitality</span>
      </span>

      {/* headline */}
      <h1
        className="mx-auto mt-9 flex max-w-[1100px] flex-col items-center gap-y-5"
        style={{ fontFamily: "'Hammersmith One', sans-serif", fontWeight: 400, fontSize: "clamp(2.7rem, 7vw, 5.8rem)", lineHeight: 1.02, letterSpacing: "-0.02em" }}
      >
        <span className="block text-[#0a0a0a]">Where service meets</span>
        <span className="flex items-center justify-center">
          <LayoutTextFlip
            text=""
            words={["Intelligence", "Automation", "Hospitality", "Efficiency"]}
            duration={2500}
          />
        </span>
      </h1>

      {/* CTAs */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-5" style={{ fontFamily: "'Inter', sans-serif" }}>
        <button
          className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-medium text-white transition hover:opacity-85"
          style={{ background: "#131217" }}
        >
          <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
            <rect x="1" y="2" width="14" height="12" rx="3" stroke="white" strokeWidth="1.5" />
            <path d="M1 5h14" stroke="white" strokeWidth="1.5" />
            <circle cx="5" cy="9" r="1.5" fill="white" />
            <circle cx="11" cy="9" r="1.5" fill="white" />
          </svg>
          Book a Demo
        </button>
      </div>
    </section>
  );
}

/* ---------- Feature cards + connectors ---------- */
const FEATURES = [
  { icon: Phone, title: "Every Call Answered", desc: "24/7 AI voice agents never miss a call." },
  { icon: Calendar, title: "Reservations Taken", desc: "Instant bookings, zero back-and-forth." },
  { icon: RefreshCw, title: "PMS Synced", desc: "Live updates across your property system." },
  { icon: Globe, title: "30+ Languages", desc: "Speak every guest's language, naturally." },
  { icon: BarChart3, title: "Insights You Need", desc: "Real-time analytics to improve every stay." },
];

function FeatureCardsWithConnectors() {
  // fixed design width so the SVG connectors line up with the 5 card centers
  const W = 1360;
  const gap = 40;
  const cardW = (W - gap * 4) / 5;
  const centers = Array.from({ length: 5 }, (_, i) => cardW / 2 + i * (cardW + gap));
  const meetX = W / 2;
  const meetY = 88;
  const OVERLAP = 20; // extend traces up into the cards so they visibly connect

  return (
    <div className="mx-auto mt-24 hidden max-w-[1360px] px-0 lg:block" style={{ width: W }}>
      <div
        className="grid items-stretch"
        style={{ gridTemplateColumns: `repeat(5, ${cardW}px)`, columnGap: gap }}
      >
        {FEATURES.map((f) => {
          return (
            <div
              key={f.title}
              className="rounded-2xl border border-gray-200/90 bg-white p-5"
              style={{
                boxShadow: "0 14px 34px -14px rgba(40,20,90,0.18)",
                zIndex: 1,
              }}
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "#f0eff3" }}>
                <f.icon size={22} style={{ color: "#0a0a0a" }} />
              </span>
              <div className="text-[15px] font-semibold text-[#0a0a0a]" style={{ fontFamily: "'Inter', sans-serif" }}>{f.title}</div>
              <p className="mt-1 text-[13px] leading-snug text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>{f.desc}</p>
            </div>
          );
        })}
      </div>

      {/* converging connector lines with a laser pulse running down each (pulled up behind the cards so they touch) */}
      <svg
        width={W}
        height={meetY + 8 + OVERLAP}
        viewBox={`0 ${-OVERLAP} ${W} ${meetY + 8 + OVERLAP}`}
        fill="none"
        className="relative block"
        style={{ marginTop: -OVERLAP, zIndex: -1 }}
      >
        {centers.map((cx, i) => {
          // circuit-style trace: drop down, square (slightly rounded) corner toward the centre trunk, join it
          const r = 7; // corner radius
          const branchY = Math.abs(i - 2) === 2 ? 30 : 52; // outer branches join higher, inner lower
          let d;
          if (cx === meetX) {
            d = `M ${cx} ${-OVERLAP} V ${meetY}`; // centre trunk straight down
          } else if (cx < meetX) {
            d = `M ${cx} ${-OVERLAP} V ${branchY - r} Q ${cx} ${branchY} ${cx + r} ${branchY} H ${meetX}`;
          } else {
            d = `M ${cx} ${-OVERLAP} V ${branchY - r} Q ${cx} ${branchY} ${cx - r} ${branchY} H ${meetX}`;
          }
          return (
            <g key={i}>
              {/* thin, clean light-gray trace */}
              <path d={d} stroke="#c4c1d6" strokeWidth="1.5" strokeLinecap="round" />
              {/* subtle white light running through it */}
              <path
                d={d}
                pathLength={100}
                className="laser-line"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 5px rgba(255,255,255,0.9))", animationDelay: `${i * 0.22}s` }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* mobile: cards stack, no connectors */
function FeatureCardsMobile() {
  return (
    <div className="mx-auto mt-10 grid max-w-md grid-cols-1 gap-3 px-6 sm:grid-cols-2 lg:hidden">
      {FEATURES.map((f) => (
        <div key={f.title} className="rounded-2xl border border-gray-200 bg-white p-5">
          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "#f0eff3" }}>
            <f.icon size={22} style={{ color: "#0a0a0a" }} />
          </span>
          <div className="text-[15px] font-semibold text-[#0a0a0a]">{f.title}</div>
          <p className="mt-1 text-[13px] leading-snug text-gray-500">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Dashboard ---------- */
const STATS = [
  { label: "Total Calls", value: "1,248", delta: "+16%" },
  { label: "Reservations", value: "356", delta: "+22%" },
  { label: "PMS Updates", value: "1,248", delta: "+16%" },
  { label: "Languages Used", value: "32", delta: "+6" },
  { label: "Resolution Rate", value: "98.5%", delta: "+2.3%" },
];

function Dashboard() {
  return (
    <div className="relative mx-auto -mt-8 w-full max-w-[1200px] px-4 lg:px-0">
      {/* strong spotlight beam pouring down onto the dashboard */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-26%] z-0 h-[150%] w-[78%] -translate-x-1/2"
        style={{
          clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0% 100%)",
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(196,188,255,0.55) 38%, rgba(124,108,255,0.18) 68%, rgba(124,108,255,0) 90%)",
          filter: "blur(34px)",
        }}
      />
      {/* intense core bloom at the top */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-16%] z-0 h-[60%] w-[60%] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 30%, rgba(255,255,255,0.95) 0%, rgba(150,135,255,0.5) 35%, rgba(124,108,255,0) 70%)",
          filter: "blur(40px)",
          mixBlendMode: "screen",
        }}
      />
      {/* hot white core where the connectors converge */}
      <div
        className="pointer-events-none absolute left-1/2 top-[-6%] z-0 h-24 w-24 -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, #ffffff 0%, rgba(255,255,255,0) 68%)", filter: "blur(6px)" }}
      />
      <div
        className="relative z-10 overflow-hidden rounded-2xl"
        style={{
          boxShadow:
            "0 90px 140px -30px rgba(18,12,55,0.60), 0 50px 90px -24px rgba(20,14,60,0.45), 0 24px 48px -18px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/dashboard.png"
          alt="Dynoz AI dashboard on desktop"
          className="w-full select-none"
          style={{ display: "block", transform: "scale(1)", transformOrigin: "center 40%" }}
        />
      </div>
    </div>
  );
}

function CallVolumeChart() {
  // smooth area chart
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const path =
    "M0,150 C60,140 90,120 150,120 S250,135 300,105 S400,60 450,85 S560,120 600,95 S700,40 780,55 L840,50";
  return (
    <div className="flex gap-3">
      <div className="flex flex-col justify-between py-1 text-[11px] text-gray-400" style={{ height: 190 }}>
        <span>600</span><span>400</span><span>200</span><span>0</span>
      </div>
      <div className="min-w-0 flex-1">
        <svg viewBox="0 0 840 190" preserveAspectRatio="none" className="h-[190px] w-full" fill="none">
          <defs>
            <linearGradient id="cv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={VIOLET} stopOpacity="0.22" />
              <stop offset="100%" stopColor={VIOLET} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L840,190 L0,190 Z`} fill="url(#cv)" />
          <path d={path} stroke={VIOLET} strokeWidth="2.5" />
        </svg>
        <div className="mt-2 flex justify-between text-[11px] text-gray-400">
          {days.map((d) => <span key={d}>{d}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export function DynozLanding() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen text-[#0a0a0a]" style={{ background: "#f6f5f2", overflowX: "clip" }}>
      {/* black frame on top/left/right only (no bottom edge); rounded top inner corners */}
      <div
        aria-hidden
        className="pointer-events-none fixed z-[70] transition-all duration-500 ease-out"
        style={{
          top: scrolled ? 11 : 0,
          left: scrolled ? 11 : 0,
          right: scrolled ? 11 : 0,
          bottom: 0, // pinned to viewport bottom -> no bottom band
          opacity: scrolled ? 1 : 0,
          borderRadius: scrolled ? "30px 30px 0 0" : 0,
          boxShadow: "0 0 0 100vmax #0a0a0a",
        }}
      />
      <Navbar />

      {/* top area sits over the soft aurora light */}
      <div className="relative">
        <AuroraBackground className="absolute inset-0 h-full min-h-0 justify-start bg-[#f6f5f2]">
          <></>
        </AuroraBackground>
        {/* meteor shower ambient layer */}
        <Meteors className="z-[5]" />
        <div className="relative z-10 pt-32 pb-8">
          <Hero />
          <FeatureCardsWithConnectors />
          <FeatureCardsMobile />
        </div>
      </div>

      <Dashboard />
    </div>
  );
}
