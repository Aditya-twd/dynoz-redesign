"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type Transition,
} from "motion/react";
import {
  CalendarCheck,
  Building2,
  ShoppingBag,
  Link2,
  RefreshCw,
  Sparkles,
  Mic,
  type LucideIcon,
} from "lucide-react";
import {
  OracleLogo,
  CloudbedsLogo,
  HubSpotLogo,
  SalesforceLogo,
  SheetsLogo,
  MailchimpLogo,
  SlackLogo,
  WhatsAppLogo,
  LinkedInLogo,
  AnalyticsLogo,
  MewsLogo,
  StripeLogo,
} from "./BrandLogos";

/* ------------------------------------------------------------------ *
 * Fixed design stage. Every element is placed in this coordinate space
 * (1500 × 600) and the whole stage is uniformly scaled to fit its
 * container, so the layout stays pixel-consistent at any width.
 * ------------------------------------------------------------------ */
const STAGE_W = 1500;
const STAGE_H = 600;
// how far past the design size the stage may zoom (1.15 = 15% larger)
const MAX_SCALE = 1.15;

const CENTER_Y = 300;

/* Left input cards ------------------------------------------------- */
const CARD_LEFT = 27;
const CARD_DOT_X = 384; // right end of card = connector origin
const ICON_CX = 167;
const LEFT_ROWS = {
  prestay: 101,
  instay: 300,
  poststay: 490,
} as const;

/* Connect / Sync pills -------------------------------------------- */
const CONNECT_X = 430;
const SYNC_X = 1052;
// spokes fan out of the Sync pill's icon circle (icon sits ~26px left of the
// pill centre, which is +26 in the mirrored connector space)
const SYNC_HUB_X = SYNC_X + 26;
// left spokes fan out of the Connect pill's icon circle (mirror of Sync hub)
const CONNECT_HUB_X = CONNECT_X - 26;
const LEFT_NODE_X = 325; // mirrors the right side's first logo column (1500 - 1175)
const ROW_FADE_START = 0;

/* Center AI card — wide & short (rectangular) --------------------- */
const C_LEFT = 525;
const C_RIGHT = 970;
const C_TOP = 170;
const C_BOTTOM = 430;
const C_MIDX = (C_LEFT + C_RIGHT) / 2;

/* Right integration tree ------------------------------------------ */
const TRUNK_X = 1073;
const DOT_X = 1128;
const LOGO_X = [1175, 1315, 1455];
const ROW_FADE_END = 1500;
const RIGHT_ROWS = [80, 218, 370, 512];

const LINE = "#b6b7b5";
const LINE_W = 2;
const CORNER = 30;

/* Traveling burst-laser pulse along a connector path (site theme). */
function Laser({ d, delay = 0, dur = 2 }: { d: string; delay?: number; dur?: number }) {
  return (
    <motion.path
      d={d}
      stroke="#9d5bb5"
      strokeWidth={2.6}
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray="12 88"
      initial={{ strokeDashoffset: 100 }}
      animate={{ strokeDashoffset: 0 }}
      transition={{ duration: dur, repeat: Infinity, ease: "linear", delay }}
    />
  );
}

type SoftColor = {
  text: string;
  icon: string;
  glow: string; // rgb triplet
};

const COLORS: Record<keyof typeof LEFT_ROWS, SoftColor> = {
  prestay: { text: "#15A34A", icon: "#16A34A", glow: "34,197,94" },
  instay: { text: "#2563EB", icon: "#2563EB", glow: "59,130,246" },
  poststay: { text: "#E11D48", icon: "#E11D48", glow: "244,63,94" },
};

const ROW_DOT_COLORS = ["#EF4444", "#3B82F6", "#8B5CF6", "#F59E0B"];

/* ------------------------------------------------------------------ */

/* scroll-velocity marquee row — drifts at baseVelocity and speeds up /
   reverses with the user's scroll, then settles back (magicui-style) */
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return min + (((v - min) % range) + range) % range;
};

function VelocityTicker({
  langs,
  baseVelocity,
  direction,
  reduce,
}: {
  langs: string[];
  baseVelocity: number;
  direction: 1 | -1;
  reduce: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });
  const dirRef = useRef(direction);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const vf = velocityFactor.get();
    // scrolling flips/boosts the drift direction, idle returns to the default
    if (vf < 0) dirRef.current = -direction as 1 | -1;
    else if (vf > 0) dirRef.current = direction;
    let moveBy = dirRef.current * baseVelocity * (delta / 1000);
    moveBy += moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <motion.div className="flex w-max items-center gap-[6px]" style={{ x }}>
      {[...langs, ...langs].map((l, idx) => {
        const isCount = l.startsWith("🌐");
        return (
          <span
            key={idx}
            className={`whitespace-nowrap rounded-full bg-white px-[9px] py-[3px] text-[10.5px] ${
              isCount ? "font-semibold" : "font-medium"
            }`}
            style={{
              color: isCount ? "#a855f7" : "#6e6e78",
              boxShadow: "2px 2px 5px rgba(176,172,192,0.4), -2px -2px 5px rgba(255,255,255,0.9)",
            }}
          >
            {l}
          </span>
        );
      })}
    </motion.div>
  );
}

function useStageScale() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      // allow the stage to grow past its design size for a larger overall look
      setScale(Math.min(MAX_SCALE, w / STAGE_W));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { ref, scale };
}

/* ------------------------------------------------------------------ */

export default function DynozFlow() {
  const { ref, scale } = useStageScale();
  const reduce = useReducedMotion();

  const float: Transition = { duration: 4, repeat: Infinity, ease: "easeInOut" };

  return (
    <div ref={ref} className="w-full" style={{ maxWidth: STAGE_W * MAX_SCALE }}>
      <div
        className="relative mx-auto origin-top"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          marginBottom: (scale - 1) * STAGE_H,
        }}
      >
        {/* ---------- Connector layer ---------- */}
        <svg
          width={STAGE_W}
          height={STAGE_H}
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          className="absolute inset-0"
          fill="none"
        >
          <defs>
            <linearGradient
              id="fadeRight"
              gradientUnits="userSpaceOnUse"
              x1={TRUNK_X}
              y1="0"
              x2={ROW_FADE_END}
              y2="0"
            >
              <stop offset="0" stopColor={LINE} />
              <stop offset="0.92" stopColor={LINE} />
              <stop offset="1" stopColor={LINE} stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="fadeLeft"
              gradientUnits="userSpaceOnUse"
              x1={CONNECT_HUB_X}
              y1="0"
              x2={ROW_FADE_START}
              y2="0"
            >
              <stop offset="0" stopColor={LINE} />
              <stop offset="0.92" stopColor={LINE} />
              <stop offset="1" stopColor={LINE} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* mirror the whole connector layer so inputs sit on the right, integrations on the left */}
          <g>
          {/* left spokes: mirror of the right side — each row runs horizontally
              off the left edge (fading out), then a short diagonal lead-in
              curves round to converge on the Connect icon */}
          {(Object.keys(LEFT_ROWS) as (keyof typeof LEFT_ROWS)[]).map((k, i) => {
            const y = LEFT_ROWS[k];
            const bx = LEFT_NODE_X + 50;
            const rad = 16;
            const dx = CONNECT_HUB_X - bx;
            const dy = CENTER_Y - y;
            const len = Math.hypot(dx, dy) || 1;
            const p1x = (bx + (dx / len) * rad).toFixed(1);
            const p1y = (y + (dy / len) * rad).toFixed(1);
            const d = `M${CONNECT_HUB_X},${CENTER_Y} L${p1x},${p1y} Q${bx},${y} ${bx - rad},${y} H${CARD_LEFT + 323}`;
            return (
              <motion.path
                key={k}
                d={d}
                stroke={LINE}
                strokeWidth={LINE_W}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: 0.25 + i * 0.08, ease: "easeInOut" }}
              />
            );
          })}

          {/* Connect -> center card, center card -> Sync (draw in on scroll) */}
          <motion.path
            d={`M${CONNECT_X + 48},${CENTER_Y} H${C_LEFT}`}
            stroke={LINE}
            strokeWidth={LINE_W}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.5, ease: "easeInOut" }}
          />
          <motion.path
            d={`M${C_RIGHT},${CENTER_Y} H${SYNC_X - 48}`}
            stroke={LINE}
            strokeWidth={LINE_W}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeInOut" }}
          />

          {/* each row runs horizontally from just inside the 1st column, then a
              short diagonal lead-in curves round to converge on the Sync icon */}
          {RIGHT_ROWS.map((y, r) => {
            const bx = LOGO_X[0] - 50;
            const rad = 16;
            const dx = SYNC_HUB_X - bx;
            const dy = CENTER_Y - y;
            const len = Math.hypot(dx, dy) || 1;
            const p1x = (bx + (dx / len) * rad).toFixed(1);
            const p1y = (y + (dy / len) * rad).toFixed(1);
            const d = `M${SYNC_HUB_X},${CENTER_Y} L${p1x},${p1y} Q${bx},${y} ${bx + rad},${y} H${ROW_FADE_END}`;
            return (
              <motion.path
                key={`row-${r}`}
                d={d}
                stroke="url(#fadeRight)"
                strokeWidth={LINE_W}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.7 + r * 0.08, ease: "easeInOut" }}
              />
            );
          })}

          {/* theme burst-laser pulses along the main flow */}
          {!reduce && (
            <>
              <Laser d={`M${CONNECT_X + 48},${CENTER_Y} H${C_LEFT}`} delay={0.4} dur={1.4} />
              <Laser d={`M${C_RIGHT},${CENTER_Y} H${SYNC_X - 48}`} delay={0.65} dur={1.4} />
            </>
          )}
          </g>
        </svg>

        {/* ---------- Left journey capsules (sitting on the fading spoke lines) ---------- */}
        {(Object.keys(LEFT_ROWS) as (keyof typeof LEFT_ROWS)[]).map((k, i) => (
          <LeftCard
            key={k}
            label={k === "prestay" ? "Pre-stay" : k === "instay" ? "In-stay" : "Post-stay"}
            color={COLORS[k]}
            cy={LEFT_ROWS[k]}
            delay={0.25 + i * 0.08}
            reduce={!!reduce}
            Icon={
              k === "prestay"
                ? CalendarCheck
                : k === "instay"
                ? Building2
                : ShoppingBag
            }
          />
        ))}

        {/* ---------- Connect pill (near the input cards) ---------- */}
        <Pill x={CONNECT_X} y={CENTER_Y} label="Connect" delay={0.24} reduce={!!reduce}>
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#111418]">
            <Link2 className="h-[15px] w-[15px] text-white" strokeWidth={2.4} />
          </span>
        </Pill>

        {/* ---------- Sync pill (near the integrations) ---------- */}
        <Pill x={SYNC_X} y={CENTER_Y} label="Sync" delay={0.28} reduce={!!reduce}>
          <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#111418]">
            <RefreshCw className="h-[14px] w-[14px] text-white" strokeWidth={2.4} />
          </span>
        </Pill>

        {/* ---------- Center AI card ---------- */}
        <CenterCard reduce={!!reduce} />

        {/* ---------- Right integration logos ---------- */}
        {RIGHT_ROWS.map((y, r) =>
          LOGO_X.map((x, c) => {
            const idx = r * 3 + c;
            return (
              <LogoNode
                key={`${r}-${c}`}
                x={x}
                y={y}
                delay={0.3 + idx * 0.03}
                floatT={float}
                reduce={!!reduce}
              >
                {LOGOS[idx]}
              </LogoNode>
            );
          })
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Sub-components
 * ------------------------------------------------------------------ */

const LOGO_BOX = "block h-[26px] w-[26px]";
const LOGOS = [
  <OracleLogo key="o" className="block h-[13px] w-[42px]" />,
  <CloudbedsLogo key="c" className={LOGO_BOX} />,
  <HubSpotLogo key="h" className={LOGO_BOX} />,
  <SalesforceLogo key="s" className="block h-[22px] w-[30px]" />,
  <SheetsLogo key="g" className="block h-[26px] w-[22px]" />,
  <MailchimpLogo key="m" className={LOGO_BOX} />,
  <SlackLogo key="sl" className={LOGO_BOX} />,
  <WhatsAppLogo key="w" className={LOGO_BOX} />,
  <LinkedInLogo key="li" className={LOGO_BOX} />,
  <AnalyticsLogo key="a" className="block h-[26px] w-[20px]" />,
  <MewsLogo key="me" className="block h-[20px] w-[28px]" />,
  <StripeLogo key="st" className="block h-[16px] w-[42px]" />,
];

function LeftCard({
  label,
  color,
  cy,
  delay,
  reduce,
  Icon,
}: {
  label: string;
  color: SoftColor;
  cy: number;
  delay: number;
  reduce: boolean;
  Icon: LucideIcon;
}) {
  const W = 323; // capsule ends just before the spoke's curved corner
  const H = 84;
  return (
    <motion.div
      className="absolute"
      style={{ left: CARD_LEFT, top: cy - H / 2, width: W, height: H }}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -4 }}
    >
      {/* colored capsule — fades in from the left, crisply defined on the right */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `linear-gradient(90deg, rgba(${color.glow},0) 0%, rgba(${color.glow},0.14) 26%, rgba(${color.glow},0.13) 100%)`,
        }}
      />
      {/* icon circle */}
      <div
        className="absolute grid place-items-center rounded-full bg-white"
        style={{
          left: ICON_CX - CARD_LEFT - 37,
          top: H / 2 - 37,
          width: 74,
          height: 74,
          boxShadow:
            "0 8px 25px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
        }}
      >
        <Icon className="h-[26px] w-[26px]" strokeWidth={2} style={{ color: color.icon } as React.CSSProperties} />
      </div>
      {/* label */}
      <span
        className="absolute text-[22px] font-semibold tracking-[-0.01em]"
        style={{ left: ICON_CX - CARD_LEFT + 55, top: H / 2 - 16, color: color.text }}
      >
        {label}
      </span>
    </motion.div>
  );
}

function Pill({
  x,
  y,
  label,
  children,
  delay,
  reduce,
}: {
  x: number;
  y: number;
  label: string;
  children: React.ReactNode;
  delay: number;
  reduce: boolean;
}) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y }}
    >
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { y: -4 }}
        className="flex items-center gap-2 rounded-full bg-white py-[6px] pl-[6px] pr-4"
        style={{ border: `${LINE_W}px solid ${LINE}`, boxShadow: "0 3px 8px rgba(120,115,135,0.14)" }}
      >
        {children}
        <span className="text-[16px] font-medium text-[#1E2430]">{label}</span>
      </motion.div>
    </div>
  );
}

function LogoNode({
  x,
  y,
  children,
  delay,
  floatT,
  reduce,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  delay: number;
  floatT: Transition;
  reduce: boolean;
}) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y }}
    >
      <motion.div
        className="grid h-[56px] w-[56px] place-items-center rounded-full bg-white"
        style={{
          border: `${LINE_W}px solid ${LINE}`,
          boxShadow: "0 3px 8px rgba(120,115,135,0.14)",
        }}
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { y: -4, scale: 1.04 }}
      >
        <div className="grid place-items-center">{children}</div>
      </motion.div>
    </div>
  );
}

/* -------- Center AI card -------- */

/* languages ticker — represents the 30+ languages Dynoz speaks (two rows) */
const LANGS_A = [
  "🌐 30+ languages",
  "🇬🇧 English",
  "🇪🇸 Español",
  "🇫🇷 Français",
  "🇩🇪 Deutsch",
  "🇯🇵 日本語",
  "🇮🇳 हिन्दी",
  "🇳🇱 Nederlands",
];
const LANGS_B = [
  "🇮🇹 Italiano",
  "🇧🇷 Português",
  "🇨🇳 中文",
  "🇸🇦 العربية",
  "🇷🇺 Русский",
  "🇰🇷 한국어",
  "🇹🇷 Türkçe",
  "🌐 30+ languages",
];


function CenterCard({ reduce }: { reduce: boolean }) {
  const W = C_RIGHT - C_LEFT;
  const H = C_BOTTOM - C_TOP;
  return (
    <motion.div
      className="absolute"
      style={{ left: C_MIDX - W / 2, top: C_TOP, width: W }}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="relative rounded-[30px]"
        style={{
          height: H,
          background: "linear-gradient(180deg, #ffffff 0%, #fbfafc 100%)",
          border: "1px solid #e7e6ee",
          boxShadow:
            "0 24px 50px -20px rgba(84,78,104,0.32), 14px 14px 34px rgba(176,172,192,0.42), -14px -14px 34px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
        animate={reduce ? undefined : { scale: [1, 1.006, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* faint peach ambient glow rising from the broadcast hub */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] rounded-b-[30px]"
          style={{ background: "radial-gradient(120% 90% at 50% 100%, rgba(224,150,112,0.14) 0%, rgba(224,150,112,0) 62%)" }}
        />

        {/* languages ticker — two velocity rows that react to page scroll */}
        {[
          { langs: LANGS_A, top: 16, direction: 1 as const, speed: 3 },
          { langs: LANGS_B, top: 44, direction: -1 as const, speed: 2.6 },
        ].map((row, r) => (
          <div
            key={r}
            className="absolute overflow-hidden"
            style={{
              left: 20,
              right: 20,
              top: row.top,
              height: 24,
              maskImage: "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
            }}
          >
            <VelocityTicker
              langs={row.langs}
              baseVelocity={row.speed}
              direction={row.direction}
              reduce={!!reduce}
            />
          </div>
        ))}

        {/* prompt card (slightly overflows the main card) */}
        <div
          className="absolute flex items-center justify-center gap-3.5 rounded-2xl bg-white px-5 py-[18px]"
          style={{
            left: -18,
            right: -18,
            top: "50%",
            transform: "translateY(-50%)",
            border: "1.5px solid #dcdce3",
            boxShadow:
              "6px 6px 16px rgba(176,172,192,0.5), -6px -6px 16px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.9)",
          }}
        >
          {/* voice waveform — bars grow upward only */}
          <span className="flex shrink-0 items-end gap-[3px]" style={{ height: 20 }}>
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="rounded-full"
                style={{ width: 3, height: 20, background: "#111111", transformOrigin: "bottom" }}
                animate={reduce ? undefined : { scaleY: [0.3, 1, 0.5, 0.85, 0.3] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              />
            ))}
          </span>
          <span className="text-[18px] font-medium text-[#1a1a2e]">
            How can I help your guest today?
          </span>
        </div>

        {/* concentric wave rings + AI node */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center overflow-hidden rounded-b-[30px]">
          <WaveRings reduce={reduce} />
        </div>
      </motion.div>

      {/* voice hub the assistant broadcasts from, overlapping the bottom edge */}
      <motion.div
        className="absolute left-1/2 grid h-[70px] w-[70px] -translate-x-1/2 place-items-center rounded-full bg-white"
        style={{ top: H - 35, boxShadow: "0 16px 28px -10px rgba(150,145,168,0.45)" }}
        animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span
          className="grid h-[46px] w-[46px] place-items-center rounded-full"
          style={{
            background: "linear-gradient(150deg, #fdeeeb 0%, #f9dcd5 100%)",
            boxShadow: "inset 2px 2px 6px rgba(198,152,142,0.5), inset -2px -2px 6px rgba(255,255,255,0.9)",
          }}
        >
          <Mic className="h-[22px] w-[22px]" strokeWidth={2} style={{ color: "#c0704a" }} />
        </span>
      </motion.div>
    </motion.div>
  );
}

function DynozMark() {
  return (
    <span className="grid h-[38px] w-[38px] place-items-center overflow-hidden rounded-[11px]">
      <svg viewBox="0 0 40 40" className="h-[38px] w-[38px]">
        <defs>
          <linearGradient id="dynozg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2CA6FF" />
            <stop offset="0.4" stopColor="#7C5CFF" />
            <stop offset="0.72" stopColor="#F0559B" />
            <stop offset="1" stopColor="#FF9D4D" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#dynozg)" />
        <path
          d="M13 10h8.2c5.4 0 9 3.9 9 10s-3.6 10-9 10H13V10zm5.4 4.6v10.8h2.4c2.9 0 4.6-2 4.6-5.4s-1.7-5.4-4.6-5.4h-2.4z"
          fill="#fff"
        />
      </svg>
    </span>
  );
}

function DatabaseGlyph() {
  return (
    <svg viewBox="0 0 30 30" className="h-[30px] w-[30px]" fill="none">
      <path
        d="M6 6.5c0-2 4-3.5 9-3.5s9 1.5 9 3.5v17c0 2-4 3.5-9 3.5s-9-1.5-9-3.5v-17z"
        fill="#2E333F"
      />
      <ellipse cx="15" cy="6.5" rx="9" ry="3.5" fill="#464C5A" />
      <ellipse cx="15" cy="6.5" rx="5.8" ry="2" fill="#2E333F" opacity="0.5" />
      <path
        d="M6 13c0 2 4 3.5 9 3.5s9-1.5 9-3.5M6 19.2c0 2 4 3.5 9 3.5s9-1.5 9-3.5"
        stroke="#20242D"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

function WaveRings({ reduce }: { reduce: boolean }) {
  // each ring grows outward from the hub (150,134) and fades — a broadcast signal
  const rings = [0, 1, 2, 3];
  const DUR = 3.2;
  return (
    <svg viewBox="0 0 300 108" className="h-[108px] w-[300px]" fill="none">
      {rings.map((i) => (
        <motion.path
          key={i}
          d="M52,102 A98,98 0 0 1 248,102"
          stroke="#c0704a"
          strokeWidth={1.6}
          strokeLinecap="round"
          style={{ transformBox: "view-box", transformOrigin: "150px 102px" }}
          initial={reduce ? false : { scale: 0.16, opacity: 0 }}
          animate={reduce ? { scale: 0.7, opacity: 0.28 } : { scale: [0.16, 1], opacity: [0, 0.5, 0] }}
          transition={{
            duration: DUR,
            repeat: Infinity,
            ease: "easeOut",
            times: [0, 0.12, 1],
            delay: (i * DUR) / rings.length,
          }}
        />
      ))}
    </svg>
  );
}
