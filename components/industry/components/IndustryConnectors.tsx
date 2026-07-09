"use client";

import { RefObject, useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export interface IndustryConnectorRefs {
  container: RefObject<HTMLDivElement | null>;
  badge: RefObject<HTMLDivElement | null>;
  cards: RefObject<HTMLDivElement | null>[];
}

interface Geometry {
  width: number;
  height: number;
  paths: string[];
  dots: { x: number; y: number }[];
}

interface Point {
  x: number;
  y: number;
}

/** Polyline through `pts` with rounded (quadratic) corners. */
function roundedPath(pts: Point[], radius = 22): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const p = pts[i];
    const next = pts[i + 1];
    const len1 = Math.hypot(p.x - prev.x, p.y - prev.y);
    const len2 = Math.hypot(next.x - p.x, next.y - p.y);
    const r = Math.min(radius, len1 / 2, len2 / 2);
    if (len1 === 0 || len2 === 0) continue;
    const a = {
      x: p.x - ((p.x - prev.x) / len1) * r,
      y: p.y - ((p.y - prev.y) / len1) * r,
    };
    const b = {
      x: p.x + ((next.x - p.x) / len2) * r,
      y: p.y + ((next.y - p.y) / len2) * r,
    };
    d += ` L ${a.x} ${a.y} Q ${p.x} ${p.y} ${b.x} ${b.y}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function relativeRect(el: HTMLElement, container: HTMLElement) {
  const c = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return {
    left: r.left - c.left,
    right: r.right - c.left,
    top: r.top - c.top,
    bottom: r.bottom - c.top,
    cx: r.left - c.left + r.width / 2,
    cy: r.top - c.top + r.height / 2,
  };
}

/**
 * Flow wires for the industries section — the same treatment as the
 * main site's solution connectors: the Live Call chip feeds the first
 * visual card, then each card hands off to the next, snaking across
 * the alternating rows. Positions are measured from the live DOM so
 * the paths always line up with the actual layout. Desktop only.
 */
export default function IndustryConnectors({
  refs,
}: {
  refs: IndustryConnectorRefs;
}) {
  const [geo, setGeo] = useState<Geometry | null>(null);
  const reduce = useReducedMotion();

  // laser progress tied to how far the user has scrolled through the section
  const { scrollYProgress } = useScroll({
    target: refs.container,
    offset: ["start 0.75", "end 0.65"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const measure = useCallback(() => {
    const container = refs.container.current;
    const badgeEl = refs.badge.current;
    if (!container || !badgeEl) return;
    if (window.innerWidth < 1024) {
      setGeo(null);
      return;
    }

    const cards = refs.cards
      .map((r) => r.current)
      .filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) {
      setGeo(null);
      return;
    }

    const paths: string[] = [];
    const dots: Geometry["dots"] = [];
    const rects = cards.map((c) => relativeRect(c, container));
    const badge = relativeRect(badgeEl, container);

    // smooth S-curve between two points, same language as the hero lines
    const sCurve = (x1: number, y1: number, x2: number, y2: number) => {
      const midY = y1 + (y2 - y1) * 0.55;
      return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${y1 + (y2 - y1) * 0.45}, ${x2} ${y2}`;
    };

    // Live Call chip -> first visual card.
    {
      const first = rects[0];
      paths.push(sCurve(badge.cx, badge.bottom - 4, first.cx, first.top));
    }

    // Each visual card -> the next one, across the alternating rows.
    for (let i = 0; i < rects.length - 1; i++) {
      const from = rects[i];
      const to = rects[i + 1];
      paths.push(sCurve(from.cx, from.bottom, to.cx, to.top));
    }

    setGeo({
      width: container.clientWidth,
      height: container.clientHeight,
      paths,
      dots,
    });
  }, [refs]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    const container = refs.container.current;
    const ro = container ? new ResizeObserver(measure) : null;
    if (container && ro) ro.observe(container);
    return () => {
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [measure, refs]);

  if (!geo) return null;

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden lg:block"
      width={geo.width}
      height={geo.height}
      viewBox={`0 0 ${geo.width} ${geo.height}`}
      fill="none"
    >
      <defs>
        <linearGradient id="industryLaser" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C72A93" />
          <stop offset="0.5" stopColor="#9d5bb5" />
          <stop offset="1" stopColor="#3DA9FF" />
        </linearGradient>
      </defs>
      {/* base rail — thicker grey track */}
      {geo.paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="#b6b7b5"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.35, ease: "easeInOut" }}
        />
      ))}
      {/* scroll-tracking laser — draws down the whole rail as the user scrolls */}
      <motion.path
        d={geo.paths.join(" ")}
        stroke="url(#industryLaser)"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          pathLength: reduce ? 1 : progress,
          filter: "drop-shadow(0 0 6px rgba(157,91,181,0.65))",
        }}
      />
    </svg>
  );
}
