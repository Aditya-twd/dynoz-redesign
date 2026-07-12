"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Navbar, Footer } from "@/components/site/SiteChrome";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Page frame — the same navbar + footer as the home page, with the guide-line background. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-[#1a1a2e]" style={{ background: "#ffffff", overflowX: "clip", fontFamily: "'Outfit', sans-serif" }}>
      <Navbar />
      <main id="main" className="relative">
        {children}
      </main>
      <Footer />
    </div>
  );
}

/** Inner-page hero band — eyebrow, headline, optional lead + meta. */
export function PageHero({
  eyebrow,
  title,
  lead,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <section className="px-6 pt-32 pb-10 text-center sm:pt-36 sm:pb-14">
      <motion.div
        className="mx-auto flex max-w-[820px] flex-col items-center"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {/* eyebrow + headline share the aurora backdrop so the badge sits over the colour */}
        <div className="relative flex flex-col items-center">
          {/* pastel aurora with frosted vertical slats — same backdrop as the home tagline */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[460%] w-[210%] max-w-[1650px] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 64%, transparent 86%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 64%, transparent 86%)",
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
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
            {/* frosted vertical slats — same as the home tagline */}
            <span
              className="absolute inset-0"
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0) 95px, rgba(255,255,255,0.7) 95px, rgba(255,255,255,0.7) 96px)",
              }}
            />
            <span
              className="absolute inset-0"
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.02) 48px, rgba(255,255,255,0.1) 96px)",
              }}
            />
          </span>

          <span
            className="relative z-10 inline-flex items-center rounded-full px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white"
            style={{ background: "#1a1a2e" }}
          >
            {eyebrow}
          </span>

          <h1
            className="relative z-10 mt-6 inline-block rounded-[14px] px-3.5 py-1 text-center text-[#1a1a2e]"
            style={{
              fontWeight: 700,
              fontSize: "clamp(2.3rem, 5.6vw, 3.9rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              background: "#ffffff",
              boxShadow: "0 20px 46px -24px rgba(84,78,104,0.35)",
            }}
          >
            {title}
          </h1>
        </div>

        {lead && <p className="relative z-10 mt-7 max-w-[600px] text-[17px] leading-relaxed text-[#6e6e78]">{lead}</p>}
        {meta && <div className="relative z-10 mt-6">{meta}</div>}
      </motion.div>
    </section>
  );
}
