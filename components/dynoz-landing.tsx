"use client";

import { useState, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Meteors } from "@/components/meteors";
import DynozFlow from "@/components/DynozFlow";
import SolutionSection from "@/components/solution/SolutionSection";
import DynozBentoSection from "@/components/bento/DynozBentoSection";
import DynozIndustrySection from "@/components/industry/DynozIndustrySection";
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
  Monitor,
  MessageCircle,
  AlertTriangle,
  Sparkles,
  Plane,
  Ticket,
  BedDouble,
  CalendarCheck,
  Building2,
  ShoppingBag,
  Link2,
  Database,
  Stethoscope,
  UtensilsCrossed,
  Info,
} from "lucide-react";

const VIOLET = "#6d5cf6";
const VIOLET_SOFT = "#efedfd";

/* ---------- Motion helpers ---------- */
const EASE = [0.22, 1, 0.36, 1] as const;

// fade + rise into view on scroll (once)
function Reveal({ children, className, delay = 0, y = 26 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// hero entrance — original fade + rise stagger
const heroParent = { hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } } };
const heroItem = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// grouped reveals elsewhere (slide only, no fade)
const staggerParent = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const staggerItem = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } } };

/* ---------- Logo (Dynoz mark + wordmark) ---------- */
function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dynoz-logo.png" alt="Dynoz" style={{ height: 30, width: "auto", display: "block" }} />
      <span className="text-[28px] font-bold leading-none text-[#1a1a2e]" style={{ letterSpacing: "0.02em", fontFamily: "'Outfit', sans-serif" }}>
        DYNOZ
      </span>
    </div>
  );
}

/* ---------- Book a Demo button (shared, site-theme neumorphic ring + dark pill) ---------- */
function DemoButton({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <div
      className={`inline-block rounded-full ${compact ? "p-[5px]" : "p-[7px]"} ${className}`}
      style={{
        background: "#ffffff",
        boxShadow: compact
          ? "4px 4px 10px rgba(176,172,192,0.5), -4px -4px 10px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)"
          : "6px 6px 14px rgba(176,172,192,0.55), -6px -6px 14px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
      }}
    >
      <motion.button
        whileTap={{ scale: 0.96 }}
        className={`inline-flex items-center gap-2 rounded-full font-medium text-white transition hover:opacity-85 ${
          compact ? "px-5 py-2 text-[14px]" : "px-7 py-3.5 text-[15px]"
        }`}
        style={{ background: "#1a1a2e", fontFamily: "'Outfit', sans-serif" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <rect x="1" y="2" width="14" height="12" rx="3" stroke="white" strokeWidth="1.5" />
          <path d="M1 5h14" stroke="white" strokeWidth="1.5" />
          <circle cx="5" cy="9" r="1.5" fill="white" />
          <circle cx="11" cy="9" r="1.5" fill="white" />
        </svg>
        Book a Demo
      </motion.button>
    </div>
  );
}

/* ---------- Navbar (floating dock pill — links magnify near the cursor) ---------- */
const NAV_LINKS = [
  { label: "Home", icon: Home, href: "#" },
  { label: "About", icon: Info, href: "#" },
  { label: "Industry", icon: Building2, href: "#" },
  { label: "Contact", icon: MessageCircle, href: "#" },
];

function DockItem({
  mouseX,
  label,
  Icon,
  href,
  tooltipAbove = false,
}: {
  mouseX: MotionValue<number>;
  label: string;
  Icon: ElementType;
  href: string;
  tooltipAbove?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (val) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - b.x - b.width / 2;
  });
  const size = useSpring(useTransform(distance, [-110, 0, 110], [40, 60, 40]), {
    mass: 0.1,
    stiffness: 180,
    damping: 13,
  });
  const iconSize = useSpring(useTransform(distance, [-110, 0, 110], [18, 27, 18]), {
    mass: 0.1,
    stiffness: 180,
    damping: 13,
  });
  const [hovered, setHovered] = useState(false);

  return (
    <a href={href} aria-label={label} className="flex items-start">
      <motion.div
        ref={ref}
        style={{ width: size, height: size }}
        whileTap={{ scale: 0.9 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center justify-center rounded-full bg-white"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow:
              "3px 3px 8px rgba(176,172,192,0.45), -3px -3px 8px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
          }}
        />
        {/* label tooltip — below the tile in the navbar, above it in the bottom dock */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, y: tooltipAbove ? 6 : -6, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: tooltipAbove ? 4 : -4, x: "-50%" }}
              transition={{ duration: 0.18 }}
              className={`absolute left-1/2 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold text-white ${
                tooltipAbove ? "bottom-full mb-2" : "top-full mt-2"
              }`}
              style={{ background: "#1a1a2e" }}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
        <motion.span
          style={{ width: iconSize, height: iconSize }}
          className="relative flex items-center justify-center text-[#6e6e78]"
        >
          <Icon className="h-full w-full" strokeWidth={1.9} />
        </motion.span>
      </motion.div>
    </a>
  );
}

function Navbar() {
  const mouseX = useMotionValue(Infinity);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glass = {
    background: "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.35) 100%)",
    backdropFilter: "blur(22px) saturate(180%)",
    WebkitBackdropFilter: "blur(22px) saturate(180%)",
    border: "1px solid rgba(255,255,255,0.75)",
    boxShadow:
      "0 12px 32px -12px rgba(84,78,104,0.25), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 rgba(255,255,255,0.35)",
  } as const;

  return (
    <>
      {/* top bar — only at the top of the page, slides away once scrolling starts */}
      <AnimatePresence>
        {!scrolled && (
          <motion.nav
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-50 flex h-[58px] items-center justify-between px-5 lg:px-8"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            <Logo />

            <div
              className="hidden h-10 items-start gap-2.5 lg:flex"
              onMouseMove={(e) => mouseX.set(e.clientX)}
              onMouseLeave={() => mouseX.set(Infinity)}
            >
              {NAV_LINKS.map((l) => (
                <DockItem key={l.label} mouseX={mouseX} label={l.label} Icon={l.icon} href={l.href} />
              ))}
            </div>

            <DemoButton compact />
          </motion.nav>
        )}
      </AnimatePresence>

      {/* once scrolling starts the four buttons dock at the bottom of the screen */}
      <AnimatePresence>
        {scrolled && (
          <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 hidden justify-center lg:flex">
            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 28, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-start gap-2.5 rounded-full px-4 pb-2 pt-2.5"
              style={glass}
              onMouseMove={(e) => mouseX.set(e.clientX)}
              onMouseLeave={() => mouseX.set(Infinity)}
            >
              {NAV_LINKS.map((l) => (
                <DockItem key={l.label} mouseX={mouseX} label={l.label} Icon={l.icon} href={l.href} tooltipAbove />
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <motion.section className="px-6 pt-2 text-center" variants={heroParent} initial="hidden" animate="show">
      {/* badge — main site's "New · Built for hospitality" */}
      <motion.span
        variants={heroItem}
        className="inline-flex items-center gap-2 rounded-full bg-[#ffffff] px-2 py-2 pr-4 text-[13px] font-medium"
        style={{
          fontFamily: "'Outfit', sans-serif",
          boxShadow: "5px 5px 12px rgba(176,172,192,0.5), -5px -5px 12px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)",
        }}
      >
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
          style={{ background: "#1a1a2e", letterSpacing: "0.05em" }}
        >
          NEW
        </span>
        <span className="text-[#6e6e78]">Built for hospitality</span>
      </motion.span>

      {/* headline */}
      <motion.h1
        variants={heroItem}
        className="relative mx-auto mt-6 flex max-w-[1100px] flex-col items-center gap-y-5"
        style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 400, fontSize: "clamp(2.7rem, 7vw, 5.8rem)", lineHeight: 1.02, letterSpacing: "-0.02em" }}
      >
        {/* pastel aurora with frosted vertical slats, in the Dynoz palette —
            a soft multicolour wash below, thin light seams dividing it into
            columns above, the whole panel dissolving at its boundaries */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300%] w-[158%] max-w-[1500px] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 26%, #000 72%, transparent 97%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 26%, #000 72%, transparent 97%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          {/* colour wash — blue, purple, pink, magenta drifting left to right */}
          <span
            className="absolute inset-0"
            style={{
              background: [
                "radial-gradient(34% 60% at 10% 50%, rgba(61,169,255,0.5) 0%, rgba(61,169,255,0) 70%)",
                "radial-gradient(30% 55% at 32% 56%, rgba(142,60,196,0.38) 0%, rgba(142,60,196,0) 70%)",
                "radial-gradient(34% 60% at 55% 45%, rgba(231,84,177,0.45) 0%, rgba(231,84,177,0) 72%)",
                "radial-gradient(36% 62% at 82% 50%, rgba(199,42,147,0.4) 0%, rgba(199,42,147,0) 72%)",
                "radial-gradient(24% 50% at 97% 56%, rgba(61,169,255,0.32) 0%, rgba(61,169,255,0) 70%)",
              ].join(", "),
              filter: "blur(46px)",
            }}
          />
          {/* frosted slats — thin brighter seams cutting the wash into columns */}
          <span
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0) 78px, rgba(255,255,255,0.7) 80px, rgba(255,255,255,0.7) 84px, rgba(255,255,255,0) 86px, rgba(255,255,255,0) 96px)",
            }}
          />
          {/* faint per-column frost so each slat reads as its own glass panel */}
          <span
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.02) 48px, rgba(255,255,255,0.1) 96px)",
            }}
          />
        </span>
        <span className="block text-[#1a1a2e]">Where service meets</span>
        <span
          className="inline-block rounded-3xl bg-[#ffffff] px-9 py-2 text-black"
          style={{ fontSize: "1.12em", boxShadow: "9px 9px 26px rgba(176,172,192,0.5), -9px -9px 26px rgba(255,255,255,0.9), inset 0 1px 0 rgba(255,255,255,0.9)" }}
        >
          Intelligence
        </span>
      </motion.h1>

      <motion.p variants={heroItem} className="mx-auto mt-6 max-w-[580px] text-[19px] leading-relaxed text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>
        Dynoz is an AI operations layer built for hospitality and travel
      </motion.p>

      {/* CTAs */}
      <motion.div variants={heroItem} className="mt-12 flex flex-wrap items-center justify-center gap-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
        <DemoButton />

        {/* search bar — carved (inset) neumorphic counterpart to the raised demo button */}
        <div className="search-neu group flex items-center gap-2.5 rounded-full pl-4 pr-2.5" style={{ height: 60 }}>
          <Search size={18} className="shrink-0 text-[#8f8a7e] transition-colors group-focus-within:text-[#1a1a2e]" />
          <input
            type="text"
            placeholder="Search"
            aria-label="Search"
            className="w-32 bg-transparent text-[15px] text-[#1a1a2e] placeholder:text-[#9b968b] focus:w-48 focus:outline-none"
            style={{ fontFamily: "'Outfit', sans-serif", transition: "width 0.28s ease" }}
          />
          <kbd
            className="hidden items-center rounded-lg px-2 py-1 text-[12px] font-medium text-[#8f8a7e] sm:inline-flex"
            style={{ fontFamily: "'Outfit', sans-serif", background: "rgba(255,255,255,0.7)", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)" }}
          >
            /
          </kbd>
        </div>
      </motion.div>
    </motion.section>
  );
}

/* ---------- Feature cards + connectors ----------
   the five cards mirror the five industries below and jump to their row */
const FEATURES = [
  { icon: Stethoscope, title: "Hospitals", desc: "Appointments answered round the clock", target: "hospitals", accent: "#1a1a2e", stat: "1,248 calls today", img: "/industries/hospital-photo.jpg" },
  { icon: UtensilsCrossed, title: "Restaurants", desc: "Tables booked while service keeps moving", target: "restaurants", accent: "#1a1a2e", stat: "1,984 reservations", img: "/industries/restaurant-photo.jpg" },
  { icon: Globe, title: "OTAs", desc: "Support in every traveler's language", target: "otas", accent: "#1a1a2e", stat: "30+ languages", img: "/industries/ota-photo.jpg" },
  { icon: Plane, title: "Airports", desc: "Passenger inquiries at terminal scale", target: "airports", accent: "#1a1a2e", stat: "612 flights", img: "/industries/airport-photo.jpg" },
  { icon: BedDouble, title: "Hotels", desc: "Bookings and requests end to end", target: "hotels", accent: "#1a1a2e", stat: "87% booked tonight", img: "/industries/hotel-photo.jpg" },
];

const scrollToIndustry = (id: string) => {
  document.getElementById("industries")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.dispatchEvent(new CustomEvent("dynoz-industry", { detail: id }));
};

function FeatureCardsWithConnectors() {
  // 5 cards arranged in a 3D coverflow arc — the center card faces forward,
  // the side cards curve back into space
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="-mt-4 hidden w-full justify-center lg:flex">
      <div className="relative" style={{ width: 1360 }}>
        <div
          className="relative flex items-center justify-center"
          style={{ width: 1360, height: 340, perspective: "1700px", perspectiveOrigin: "center 45%" }}
        >
        {FEATURES.map((f, i) => {
          const o = i - 2; // -2..2 offset from centre
          const ao = Math.abs(o);
          const isHovered = hovered === i;
          // hover turns the card toward the viewer and zooms it slightly IN PLACE —
          // position and depth stay fixed so its wire never disconnects
          const transform = isHovered
            ? `translate(-50%, -50%) translateX(${o * 305}px) translateY(${ao * 18}px) translateZ(${-ao * 90}px) rotateY(${-o * 7}deg) scale(${1.02 + ao * 0.015})`
            : `translate(-50%, -50%) translateX(${o * 305}px) translateY(${ao * 18}px) translateZ(${-ao * 90}px) rotateY(${-o * 15}deg) scale(${1 + ao * 0.015})`;
          // inner edge (toward centre) darker, outer edge lighter -> 3D bevel
          const shade =
            o < 0
              ? `linear-gradient(to right, rgba(255,255,255,${0.3 * ao}) 0%, rgba(255,255,255,0) 46%, rgba(14,11,24,${0.17 * ao}) 100%)`
              : `linear-gradient(to left, rgba(255,255,255,${0.3 * ao}) 0%, rgba(255,255,255,0) 46%, rgba(14,11,24,${0.17 * ao}) 100%)`;
          // content centred in every card
          const align = "items-center text-center";
          return (
            <button
              key={f.title}
              type="button"
              aria-label={`Jump to the ${f.title} section`}
              className="absolute left-1/2 top-1/2 cursor-pointer text-left"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => scrollToIndustry(f.target)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              style={{
                width: 292,
                height: 210,
                transform,
                zIndex: isHovered ? 50 : 10 - ao,
                transformStyle: "preserve-3d",
                transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <div className={`feature-card group relative flex h-full flex-col justify-start overflow-hidden rounded-[24px] p-6 ${align}`}>
                {/* industry photo strictly at the base, fully faded before the text zone */}
                <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={f.img}
                    alt=""
                    className="h-full w-full object-cover"
                    style={{
                      maskImage: "linear-gradient(to top, #000 0%, rgba(0,0,0,0.6) 45%, transparent 92%)",
                      WebkitMaskImage: "linear-gradient(to top, #000 0%, rgba(0,0,0,0.6) 45%, transparent 92%)",
                      opacity: 0.9,
                    }}
                  />
                </span>
                {/* cursor-tracking accent spotlight */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(170px circle at var(--mx, 50%) var(--my, 50%), ${f.accent}1a 0%, transparent 70%)`,
                  }}
                />
                {ao > 0 && !isHovered && (
                  <span aria-hidden className="pointer-events-none absolute inset-0" style={{ background: shade }} />
                )}
                {/* clean text zone — icon and title on one line, one short line under */}
                <div className="relative flex items-center gap-3">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
                    style={{ background: `${f.accent}10`, color: f.accent, boxShadow: `inset 0 0 0 1px ${f.accent}22` }}
                  >
                    <f.icon size={19} strokeWidth={1.75} />
                  </span>
                  <span
                    className="text-[17px] font-semibold tracking-[-0.01em] text-[#1a1a2e]"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {f.title}
                  </span>
                </div>
                <p className="relative mt-2.5 text-[13px] leading-relaxed text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {f.desc}
                </p>
                {/* hover affordance — frosted chip over the photo */}
                <span
                  className="absolute bottom-4 left-6 inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[12px] font-semibold opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                  style={{ color: f.accent, fontFamily: "'Outfit', sans-serif" }}
                >
                  Explore <ArrowRight size={13} strokeWidth={2.4} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* each card gets its own curvy laser line flowing down into the dashboard */}
      {(() => {
        const W = 1360;
        const endY = 150; // where the lines meet — move this up/down freely
        // footprint wraps the meeting point, so the dashboard follows it up/down
        const SVG_H = endY + 24;
        // approximate projected x of each arced card centre (top of each line)
        const cxs = [164, 404, 680, 956, 1196];
        // all five lines fan in and connect at one common point on top of the dashboard
        const cX = 680;
        // each line starts tucked slightly under its card's bottom edge so the
        // joint is hidden and wire plus border read as one continuous piece
        const startY = (i: number) => 3 + Math.abs(i - 2) * 18;
        const line = (i: number, bright: boolean) => {
          const cx = cxs[i];
          const sy = startY(i);
          // smooth curve: drops vertically out of the card, then sweeps in to the common point
          const h = endY - sy;
          const d = `M ${cx} ${sy} C ${cx} ${sy + h * 0.5}, ${cX} ${sy + h * 0.64}, ${cX} ${endY}`;
          return (
            <g key={i}>
              {/* hairline rail — same colour and weight as the card border, so
                  the wire reads as the card's outline continuing downward */}
              <path
                d={d}
                stroke={bright ? "#9d5bb5" : "rgba(176,172,192,0.55)"}
                strokeWidth={bright ? 2 : 1.25}
                strokeLinecap="butt"
                strokeLinejoin="round"
                opacity={bright ? 0.9 : 1}
              />
              {/* one quiet light pulse gliding down the wire */}
              <path
                d={d}
                pathLength={100}
                stroke={bright ? "#d9c6e8" : "#9d5bb5"}
                strokeWidth={bright ? 2.6 : 1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: "8 92",
                  animation: "laser-run 2.8s linear infinite",
                  animationDelay: `${i * 0.45}s`,
                  opacity: 0.85,
                }}
              />
            </g>
          );
        };
        return (
          <>
            {/* base layer — all lines, behind the cards */}
            <svg width={W} height={SVG_H} viewBox={`0 0 ${W} ${SVG_H}`} fill="none" className="mx-auto block" style={{ marginTop: -70 }}>
              {cxs.map((_, i) => (hovered === i ? null : line(i, false)))}
              {/* common connection point — a small, quiet node */}
              <circle cx={cX} cy={endY} r={4} fill="none" stroke="#8E3CC4" strokeWidth="1" opacity="0.45">
                <animate attributeName="r" values="4;11" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.45;0" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx={cX} cy={endY} r={3.2} fill="#8E3CC4" />
              <circle cx={cX} cy={endY} r={1.2} fill="#ffffff" opacity="0.9" />
            </svg>
            {/* overlay — the hovered card's line pops forward above the other cards */}
            {hovered !== null && (
              <svg
                width={W}
                height={SVG_H}
                viewBox={`0 0 ${W} ${SVG_H}`}
                fill="none"
                className="pointer-events-none absolute"
                style={{
                  left: "50%",
                  top: 340 - 70,
                  transform: "translateX(-50%)",
                  zIndex: 60,
                }}
              >
                {line(hovered, true)}
              </svg>
            )}
          </>
        );
      })()}
      </div>
    </div>
  );
}

/* mobile: cards stack, no connectors */
function FeatureCardsMobile() {
  return (
    <div className="mx-auto mt-10 grid max-w-md grid-cols-1 gap-3 px-6 sm:grid-cols-2 lg:hidden">
      {FEATURES.map((f) => (
        <button
          key={f.title}
          type="button"
          onClick={() => scrollToIndustry(f.target)}
          className="feature-card group relative flex min-h-[170px] cursor-pointer flex-col overflow-hidden rounded-[20px] p-5 text-left"
        >
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={f.img}
              alt=""
              className="h-full w-full object-cover"
              style={{
                maskImage: "linear-gradient(to top, #000 0%, rgba(0,0,0,0.6) 45%, transparent 92%)",
                WebkitMaskImage: "linear-gradient(to top, #000 0%, rgba(0,0,0,0.6) 45%, transparent 92%)",
                opacity: 0.9,
              }}
            />
          </span>
          <div className="relative flex items-center gap-3">
            <span
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
              style={{ background: `${f.accent}10`, color: f.accent, boxShadow: `inset 0 0 0 1px ${f.accent}22` }}
            >
              <f.icon size={19} strokeWidth={1.75} />
            </span>
            <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#1a1a2e]" style={{ fontFamily: "'Outfit', sans-serif" }}>{f.title}</span>
          </div>
          <p className="relative mt-2.5 text-[13px] leading-relaxed text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>{f.desc}</p>
        </button>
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
    <div className="relative mx-auto -mt-28 w-full max-w-[1440px] px-4 lg:-mt-14 lg:px-0">
      <div
        className="relative z-10 overflow-hidden rounded-t-2xl"
        style={{
          border: "14px solid #ffffff",
          borderBottom: "none",
          // shadow clipped to the top half only — no downward cast, so the
          // dashboard fuses with the section below as one piece
          clipPath: "inset(-120px -120px 0 -120px)",
          boxShadow:
            "0 0 0 1px rgba(176,172,192,0.35), 0 -18px 40px -12px rgba(18,12,55,0.22), 0 -6px 16px -6px rgba(0,0,0,0.12)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/dashboard.png?v=2"
          alt="Dynoz AI dashboard on desktop"
          className="w-full select-none"
          style={{ display: "block", transform: "scale(1)", transformOrigin: "center 40%" }}
        />
      </div>
    </div>
  );
}

/* ---------- ROI calculator ---------- */
// simple, transparent model tuned to typical hospitality call patterns
const ROI_AUTOMATION = 0.7; // share of calls Dynoz handles without a human
const ROI_HANDLE_MIN = 5; // avg minutes a staff member spends per call
const ROI_RECOVERY = 0.35; // share of missed calls that convert once answered 24/7

const roiFmt = (n: number) => Math.round(n).toLocaleString("en-IN");

function RoiSlider({
  label, value, min, max, step, onChange, format,
}: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-medium text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>{label}</span>
        <span
          className="rounded-full px-3 py-1 text-[15px] font-bold text-[#1a1a2e]"
          style={{ fontFamily: "'Outfit', sans-serif", background: "#d5d5d5", boxShadow: "inset 2px 2px 4px rgba(176,172,192,0.45), inset -2px -2px 4px rgba(255,255,255,0.9)" }}
        >
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        className="roi-range mt-3.5"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
        style={{ background: `linear-gradient(90deg, #9d5bb5 0%, #c72a93 ${pct}%, #e2e8f2 ${pct}%, #e2e8f2 100%)` }}
      />
    </div>
  );
}

function RoiCalculator() {
  const [calls, setCalls] = useState(3000);
  const [staffCost, setStaffCost] = useState(300);
  const [bookingValue, setBookingValue] = useState(8000);
  const [missedPct, setMissedPct] = useState(25);

  const hoursSaved = (calls * ROI_AUTOMATION * ROI_HANDLE_MIN) / 60;
  const laborSavings = hoursSaved * staffCost;
  const revenueRecovered = calls * (missedPct / 100) * ROI_RECOVERY * bookingValue;
  const monthly = laborSavings + revenueRecovered;
  const annual = monthly * 12;

  const stats = [
    { label: "Labor saved / mo", value: `₹${roiFmt(laborSavings)}`, accent: "#1a1a2e" },
    { label: "Revenue recovered / mo", value: `₹${roiFmt(revenueRecovered)}`, accent: "#1a1a2e" },
    { label: "Staff hours saved / mo", value: `${roiFmt(hoursSaved)} hrs`, accent: "#6e6e78" },
  ];

  return (
    <section className="relative px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1080px]">
        {/* header */}
        <motion.div
          className="text-center"
          initial={{ y: 26 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <h2
            className="mx-auto max-w-[760px] text-[#1a1a2e]"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(1.9rem, 4.6vw, 3.4rem)", lineHeight: 1.06, letterSpacing: "-0.03em" }}
          >
            See what Dynoz gives back
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Move the sliders to match your property, Dynoz answers every call so you save staff time and recover bookings that used to slip away
          </p>
        </motion.div>

        {/* card */}
        <motion.div
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.06 }}
          className="mt-12 grid grid-cols-1 gap-8 rounded-[28px] bg-[#ffffff] p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
          style={{
            border: "1px solid rgba(176,172,192,0.4)",
            boxShadow: "10px 10px 26px rgba(176,172,192,0.55), -10px -10px 26px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.5)",
          }}
        >
          {/* inputs */}
          <div className="flex flex-col gap-7">
            <RoiSlider label="Monthly call volume" value={calls} min={200} max={15000} step={100} onChange={setCalls} format={(v) => roiFmt(v)} />
            <RoiSlider label="Staff cost per hour" value={staffCost} min={100} max={800} step={25} onChange={setStaffCost} format={(v) => `₹${roiFmt(v)}`} />
            <RoiSlider label="Average booking value" value={bookingValue} min={2000} max={40000} step={500} onChange={setBookingValue} format={(v) => `₹${roiFmt(v)}`} />
            <RoiSlider label="Calls currently missed" value={missedPct} min={5} max={50} step={1} onChange={setMissedPct} format={(v) => `${v}%`} />
          </div>

          {/* results */}
          <div
            className="flex flex-col justify-center rounded-[22px] p-7 sm:p-8"
            style={{ background: "#d5d5d5", boxShadow: "inset 3px 3px 8px rgba(176,172,192,0.5), inset -3px -3px 8px rgba(255,255,255,0.9)" }}
          >
            <div className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Estimated annual return
            </div>
            <div
              className="mt-2 leading-none"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2.6rem, 6vw, 4rem)",
                letterSpacing: "-0.03em",
                color: "#a855f7",
              }}
            >
              ₹{roiFmt(annual)}
            </div>

            <div className="mt-7 flex flex-col gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center justify-between border-t border-[#b6b7b5] pt-3 first:border-t-0 first:pt-0">
                  <span className="text-[14px] text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.label}</span>
                  <span className="text-[19px] font-bold" style={{ fontFamily: "'Outfit', sans-serif", color: s.accent }}>{s.value}</span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-[12px] leading-relaxed text-[#a0a6b4]" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Estimate based on typical hospitality call patterns, book a demo for a tailored breakdown
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Dynoz network — hub & spoke ---------- */
const CORAL = "#6e6e78";
const TILE_BG = "#fce9e6";

type NetItem = { icon: ElementType; title: string; desc: string };

const NET_LEFT: NetItem[] = [
  { icon: Phone, title: "Connected", desc: "All guest calls come in" },
  { icon: MessageCircle, title: "Converse", desc: "Natural conversations that feel human" },
  { icon: CheckCircle2, title: "Completed", desc: "Tasks completed, guests delighted" },
];
const NET_RIGHT: NetItem[] = [
  { icon: BedDouble, title: "Hotel & Stays", desc: "Check availability, book rooms, manage stays" },
  { icon: Plane, title: "Travel & OTAs", desc: "Flights, packages, activities & more" },
  { icon: Ticket, title: "Airlines", desc: "Bookings, changes, cancellations & info" },
];
const NET_BOTTOM: NetItem[] = [
  { icon: Settings, title: "Operations", desc: "Housekeeping, requests, maintenance & more" },
  { icon: Globe, title: "Multilingual", desc: "30+ languages, one seamless experience" },
];

function NetCard({ item, className = "", style }: { item: NetItem; className?: string; style?: CSSProperties }) {
  const Icon = item.icon;
  return (
    <div
      className={`group flex items-center gap-4 rounded-[24px] p-5 transition-all duration-300 hover:-translate-y-1 ${className}`}
      style={{
        background: "#ffffff",
        border: "1px solid rgba(176,172,192,0.4)",
        boxShadow: "9px 9px 22px rgba(176,172,192,0.6), -9px -9px 22px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.5)",
        ...style,
      }}
    >
      <span
        className="grid h-[56px] w-[56px] shrink-0 place-items-center rounded-[18px]"
        style={{
          background: "linear-gradient(150deg, #fdeeeb 0%, #f9dcd5 100%)",
          boxShadow: "inset 2px 2px 5px rgba(198,152,142,0.45), inset -2px -2px 5px rgba(255,255,255,0.9)",
        }}
      >
        <Icon size={26} strokeWidth={1.85} style={{ color: "#c0704a" }} />
      </span>
      <div className="min-w-0">
        <div className="text-[20px] font-bold leading-tight text-[#1a1a2e] transition-colors group-hover:text-black" style={{ fontFamily: "'Outfit', sans-serif" }}>{item.title}</div>
        <p className="mt-1.5 text-[13.5px] leading-snug text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>{item.desc}</p>
      </div>
    </div>
  );
}

function NetHub({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`rounded-[26px] p-[10px] ${className}`}
      style={{
        background: "#e8edf6",
        boxShadow: "10px 10px 24px rgba(176,172,192,0.6), -10px -10px 24px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.6)",
        ...style,
      }}
    >
      <div
        className="flex h-full w-full items-center justify-center gap-3 rounded-[18px] bg-[#ffffff] px-6"
        style={{ boxShadow: "inset 3px 3px 7px rgba(176,172,192,0.5), inset -3px -3px 7px rgba(255,255,255,0.95)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/dynoz-logo.png" alt="Dynoz" style={{ height: 40, width: "auto" }} />
        <span className="text-[30px] font-bold text-[#1a1a2e]" style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "0.06em" }}>DYNOZ</span>
      </div>
    </div>
  );
}

function NetConnectors() {
  // every path starts at the hub side and ends at its card, so the laser flows outward from Dynoz
  const paths = [
    // left
    "M485 250 H380",
    "M474 250 Q456 250 456 232 V93 Q456 75 438 75 H380",
    "M446 250 Q428 250 428 268 V407 Q428 425 410 425 H380",
    // right
    "M815 250 H920",
    "M846 250 Q864 250 864 232 V93 Q864 75 882 75 H920",
    "M856 250 Q874 250 874 268 V407 Q874 425 892 425 H920",
    // bottom
    "M650 320 V470",
    "M650 448 Q650 430 632 430 H498 Q480 430 480 448 V520",
    "M650 468 Q650 450 668 450 H802 Q820 450 820 468 V520",
  ];
  const dots = [
    [380, 75], [380, 250], [380, 425],
    [920, 75], [920, 250], [920, 425],
    [480, 520], [820, 520],
    [485, 250], [815, 250], [650, 320],
  ];
  return (
    <svg className="pointer-events-none absolute inset-0 z-0" width="1300" height="650" viewBox="0 0 1300 650" fill="none">
      {paths.map((d, i) => (
        <g key={i}>
          {/* neutral trace (same as hero connectors) */}
          <path d={d} stroke="#b6b7b5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* blue laser pulse running through it */}
          {Array.from({ length: 11 }).map((_, k) => {
            const t = k / 10;
            const op = Math.sin(Math.PI * t);
            return (
              <path
                key={k}
                d={d}
                pathLength={100}
                className="laser-line"
                stroke="#9d5bb5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ strokeDasharray: "1.6 98.4", opacity: op, animationDelay: `${i * 0.22 + k * 0.02}s` }}
              />
            );
          })}
        </g>
      ))}
      {dots.map(([x, y], i) => (
        <rect key={`d${i}`} x={x - 4} y={y - 4} width="8" height="8" rx="2.5" fill="#b6b7b5" />
      ))}
    </svg>
  );
}

function DynozNetwork() {
  return (
    <section className="relative px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1320px]">
        {/* header — hero-style headline */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative mx-auto max-w-[980px] overflow-hidden rounded-[36px] px-6 py-12 text-center sm:px-14 sm:py-16"
          style={{
            backgroundColor: "#ffffff",
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent 85px, rgba(176,172,192,0.05) 86.5px, rgba(255,255,255,0.95) 88px, transparent 89px)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "0 34px 66px -36px rgba(40,55,95,0.3), inset 0 1px 0 rgba(255,255,255,0.9)",
          }}
        >
          <h2
            className="mx-auto max-w-[880px]"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 5.2vw, 4.1rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
          >
            <span className="text-[#1a1a2e]">Dynoz handles the call,</span>
            <br />
            <span
              style={{
                color: "#a855f7",
              }}
            >
              you create the experience
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[560px] text-[16px] leading-relaxed text-[#6e6e78]" style={{ fontFamily: "'Outfit', sans-serif" }}>
            One intelligent layer across every channel, so your team stops juggling systems and starts delighting guests
          </p>
        </motion.div>

        {/* wide desktop — hub & spoke diagram */}
        <motion.div
          initial={{ y: 32 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
          className="relative mx-auto mt-16 hidden xl:block"
          style={{ width: 1300, height: 650 }}
        >
          <NetConnectors />
          {NET_LEFT.map((item, i) => (
            <NetCard key={item.title} item={item} className="absolute z-10" style={{ left: 0, top: i * 175, width: 380, height: 150 }} />
          ))}
          {NET_RIGHT.map((item, i) => (
            <NetCard key={item.title} item={item} className="absolute z-10" style={{ left: 920, top: i * 175, width: 380, height: 150 }} />
          ))}
          <NetHub className="absolute z-10" style={{ left: 485, top: 180, width: 330, height: 140 }} />
          <NetCard item={NET_BOTTOM[0]} className="absolute z-10" style={{ left: 330, top: 520, width: 300, height: 130 }} />
          <NetCard item={NET_BOTTOM[1]} className="absolute z-10" style={{ left: 670, top: 520, width: 300, height: 130 }} />
        </motion.div>

        {/* smaller screens — hub on top, cards in a grid */}
        <div className="xl:hidden">
          <NetHub className="mx-auto mt-12 w-max py-4" />
          <motion.div
            className="mx-auto mt-8 grid max-w-[880px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[...NET_LEFT, ...NET_BOTTOM, ...NET_RIGHT].map((item) => (
              <motion.div key={item.title} variants={staggerItem}>
                <NetCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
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
  return (
    <div className="min-h-screen text-[#1a1a2e]" style={{ background: "#ffffff", overflowX: "clip" }}>
      <Navbar />

      {/* top area */}
      <div className="relative">
        {/* faint vertical guide lines in the background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent 85px, rgba(176,172,192,0.05) 86.5px, rgba(255,255,255,0.9) 88px, transparent 89px)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 12%, #000 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 12%, #000 100%)",
          }}
        />
        <div className="relative z-10 pt-20 pb-8 sm:pt-28">
          <Hero />
          <FeatureCardsWithConnectors />
          <FeatureCardsMobile />
        </div>
      </div>

      {/* lower page — vertical lines continue down to the footer edge */}
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0, transparent 85px, rgba(176,172,192,0.05) 86.5px, rgba(255,255,255,0.9) 88px, transparent 89px)",
            maskImage: "linear-gradient(to bottom, #000 0%, #000 95%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 95%, transparent 100%)",
          }}
        />
        <div className="relative z-10">
          {/* industry section — its Live Call badge docks onto the hero lines' common point */}
          <div className="-mt-8 lg:-mt-14">
            <DynozIndustrySection />
          </div>
          {/* hidden for now — Solution section */}
          {false && (
          <div className="relative pb-16 sm:pb-24 pt-16 sm:pt-24">
            <SolutionSection />
            {/* progressive blur — content stays sharp up top, then blurs harder and
                dissolves into the page toward the bottom (stacked layers = smooth ramp) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[460px] sm:h-[560px]"
            >
              {[
                { blur: 2, from: 0, to: 22 },
                { blur: 5, from: 18, to: 44 },
                { blur: 12, from: 40, to: 66 },
                { blur: 24, from: 62, to: 88 },
              ].map((l, i) => (
                <div
                  key={i}
                  className="absolute inset-0"
                  style={{
                    backdropFilter: `blur(${l.blur}px)`,
                    WebkitBackdropFilter: `blur(${l.blur}px)`,
                    maskImage: `linear-gradient(to bottom, transparent ${l.from}%, #000 ${l.to}%, #000 100%)`,
                    WebkitMaskImage: `linear-gradient(to bottom, transparent ${l.from}%, #000 ${l.to}%, #000 100%)`,
                  }}
                />
              ))}
              {/* fade the blurred content out into the page background */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.5) 55%, rgba(255,255,255,0.92) 78%, #ffffff 88%, #ffffff 100%)",
                }}
              />
            </div>
          </div>
          )}
          <div className="mx-auto mt-10 w-full max-w-[1440px] px-4 lg:px-0">
            <DynozBentoSection />
          </div>
          {/* hidden for now — network headline + live-call flow diagram */}
          {false && <DynozNetwork />}
          {false && (
          <div className="relative mx-auto mt-8 w-full max-w-[1725px] pb-16">
            <DynozFlow />
            {/* progressive blur on both sides — sharp in the middle, dissolving
                toward the left/right edges */}
            {(["left", "right"] as const).map((side) => (
              <div
                key={side}
                aria-hidden
                className="pointer-events-none absolute inset-y-0 z-20 w-24 sm:w-36"
                style={{ [side]: 0 } as React.CSSProperties}
              >
                {[
                  { blur: 1.5, from: 0, to: 26 },
                  { blur: 3, from: 20, to: 50 },
                  { blur: 7, from: 44, to: 74 },
                  { blur: 13, from: 68, to: 94 },
                ].map((l, i) => (
                  <div
                    key={i}
                    className="absolute inset-0"
                    style={{
                      backdropFilter: `blur(${l.blur}px)`,
                      WebkitBackdropFilter: `blur(${l.blur}px)`,
                      maskImage: `linear-gradient(to ${side}, transparent ${l.from}%, #000 ${l.to}%, #000 100%)`,
                      WebkitMaskImage: `linear-gradient(to ${side}, transparent ${l.from}%, #000 ${l.to}%, #000 100%)`,
                    }}
                  />
                ))}
                {/* fade the blurred edge out into the page background */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to ${side}, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 60%, rgba(255,255,255,0.8) 85%, #ffffff 96%, #ffffff 100%)`,
                  }}
                />
              </div>
            ))}
          </div>
          )}
        </div>
      </div>

      {/* CTA BANNER */}
      <section className="mx-4 md:mx-12 lg:mx-20 mb-12 rounded-3xl overflow-hidden relative flex items-center justify-center" style={{ minHeight: 420 }}>
        {/* blurred fill backdrop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cta-reception.png" alt="" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "blur(34px)", transform: "scale(1.2)" }} />
        {/* full photo, softly blurred */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cta-reception.png" alt="Hotel reception" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "blur(2px)" }} />
        {/* dark-blue overlay so the headline stays legible */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(20,32,58,0.6) 0%, rgba(28,52,86,0.5) 50%, rgba(40,24,92,0.6) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: "20%", left: "25%", width: 200, height: 200, borderRadius: "50%", background: "rgba(100,180,255,0.12)", filter: "blur(50px)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "25%", width: 160, height: 160, borderRadius: "50%", background: "rgba(200,100,255,0.1)", filter: "blur(40px)" }} />
        {/* soft dark backdrop behind the text so it stays crisp over the photo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(58% 62% at 50% 52%, rgba(8,12,26,0.6) 0%, rgba(8,12,26,0.28) 45%, rgba(8,12,26,0) 72%)" }}
        />
        <motion.div
          className="relative z-10 flex flex-col items-center gap-7 text-center px-6 py-16"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.h2
            variants={staggerItem}
            className="max-w-[760px] text-white"
            style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 400, fontSize: "clamp(1.9rem, 4.4vw, 3.3rem)", lineHeight: 1.12, letterSpacing: "-0.02em", textShadow: "0 2px 18px rgba(0,0,0,0.35)" }}
          >
            Ready to transform how your business serves customers?
          </motion.h2>
          <motion.button
            variants={staggerItem}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:brightness-110"
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.1) 100%)",
              backdropFilter: "blur(16px) saturate(180%)",
              WebkitBackdropFilter: "blur(16px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.45)",
              boxShadow: "0 8px 22px -10px rgba(0,0,0,0.4)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="2" width="14" height="12" rx="3" stroke="white" strokeWidth="1.5" />
              <path d="M1 5h14" stroke="white" strokeWidth="1.5" />
              <circle cx="5" cy="9" r="1.5" fill="white" />
              <circle cx="11" cy="9" r="1.5" fill="white" />
            </svg>
            Book a Demo
          </motion.button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#b6b7b5] bg-[#ffffff] px-6 py-14 md:px-16">
        <Reveal className="w-full">
          <div className="flex flex-col gap-12 md:flex-row md:justify-between">
            {/* brand */}
            <div className="max-w-xs">
              <Logo />
              <p className="mt-4 text-[15px] text-gray-500" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Where Service Meets Intelligence
              </p>
            </div>

            {/* link columns */}
            <div className="flex flex-wrap gap-12 text-[15px] sm:gap-16 md:gap-20" style={{ fontFamily: "'Outfit', sans-serif" }}>
              <ul className="flex flex-col gap-3 text-gray-600">
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">About</a></li>
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Careers</a></li>
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Trust Center</a></li>
              </ul>
              <ul className="flex flex-col gap-3 text-gray-600">
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Privacy</a></li>
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Disclaimer</a></li>
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Partners</a></li>
              </ul>
              <ul className="flex flex-col gap-3 text-gray-600">
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Contact</a></li>
                <li><a href="#" className="transition-colors hover:text-[#1a1a2e]">Terms of Use</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-200 pt-6">
            <p className="text-[13.5px] text-gray-400" style={{ fontFamily: "'Outfit', sans-serif" }}>
              © 2026 Centora Technologies Private Limited, All rights reserved
            </p>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
