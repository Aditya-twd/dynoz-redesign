"use client";

import { RefObject, useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";

export interface ConnectorRefs {
  container: RefObject<HTMLDivElement | null>;
  pill: RefObject<HTMLDivElement | null>;
  leftCards: RefObject<HTMLDivElement | null>[];
  rightCards: RefObject<HTMLDivElement | null>[];
  bottomCards: RefObject<HTMLDivElement | null>[];
}

interface Geometry {
  width: number;
  height: number;
  paths: string[];
  dot: { x: number; y: number } | null;
}

interface Point {
  x: number;
  y: number;
}

/** Polyline through `pts` with rounded (quadratic) corners. */
function roundedPath(pts: Point[], radius = 20): string {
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
 * Draws the flow lines between the side cards, the center pill and the
 * bottom cards. Positions are measured from the live DOM, so the paths
 * always line up with the actual layout.
 */
export default function Connectors({ refs }: { refs: ConnectorRefs }) {
  const [geo, setGeo] = useState<Geometry | null>(null);

  const measure = useCallback(() => {
    const container = refs.container.current;
    const pillEl = refs.pill.current;
    if (!container || !pillEl) return;
    if (window.innerWidth < 1024) {
      setGeo(null);
      return;
    }

    const pill = relativeRect(pillEl, container);
    const paths: string[] = [];

    // Side cards -> pill (a bracket that merges into one horizontal line).
    for (const side of ["left", "right"] as const) {
      const cardRefs = side === "left" ? refs.leftCards : refs.rightCards;
      const cards = cardRefs
        .map((r) => r.current)
        .filter(Boolean) as HTMLDivElement[];
      for (const card of cards) {
        const c = relativeRect(card, container);
        const start =
          side === "left"
            ? { x: c.right, y: c.cy }
            : { x: c.left, y: c.cy };
        const pillEdge = side === "left" ? pill.left - 6 : pill.right + 6;
        const jx = (start.x + pillEdge) / 2;
        paths.push(
          roundedPath(
            [
              start,
              { x: jx, y: start.y },
              { x: jx, y: pill.cy },
              { x: pillEdge, y: pill.cy },
            ],
            22
          )
        );
      }
    }

    // Pill -> bottom cards (one vertical line that splits into three).
    const bottoms = refs.bottomCards
      .map((r) => r.current)
      .filter(Boolean) as HTMLDivElement[];
    let dot: Geometry["dot"] = null;
    if (bottoms.length > 0) {
      const rects = bottoms.map((b) => relativeRect(b, container));
      const topY = Math.min(...rects.map((r) => r.top));
      const busY = pill.bottom + (topY - pill.bottom) * 0.62;
      dot = { x: pill.cx, y: busY };
      for (const r of rects) {
        paths.push(
          roundedPath(
            [
              { x: pill.cx, y: pill.bottom - 4 },
              { x: pill.cx, y: busY },
              { x: r.cx, y: busY },
              { x: r.cx, y: r.top },
            ],
            22
          )
        );
      }
    }

    setGeo({
      width: container.clientWidth,
      height: container.clientHeight,
      paths,
      dot,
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
      {geo.paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="#CFCFEA"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            delay: 0.35 + i * 0.08,
            ease: "easeInOut",
          }}
        />
      ))}
      {geo.dot && (
        <motion.circle
          cx={geo.dot.x}
          cy={geo.dot.y}
          r={5}
          fill="#FFFFFF"
          stroke="#CFCFEA"
          strokeWidth={2}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 1.1 }}
        />
      )}
    </svg>
  );
}
