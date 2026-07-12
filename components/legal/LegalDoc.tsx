"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ChevronRight, Mail, ArrowUpRight, ArrowUp } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { PrimaryButton } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;
const CARD = "0 18px 44px -24px rgba(84,78,104,0.42), 0 2px 8px -5px rgba(84,78,104,0.12)";
const BTN_RING = "8px 8px 20px rgba(176,172,192,0.62), -8px -8px 20px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
const BTN_BG = "linear-gradient(180deg, #2c2c48 0%, #1a1a2e 100%)";
const BTN_INNER = "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 5px rgba(0,0,0,0.38), 0 10px 22px -9px rgba(26,26,46,0.6)";
const cardStyle = { border: "1px solid rgba(176,172,192,0.35)", boxShadow: CARD } as const;

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

type TocItem = { id: string; label: string };

/**
 * Shared layout + typography for the legal pages (Privacy, Terms,
 * Disclaimer). Same site chrome as every other page: neumorphic hero
 * band, a sticky "on this page" nav that tracks scroll, and typography
 * tuned to the site palette.
 */
export default function LegalDoc({
  title,
  lastUpdated,
  description,
  children,
}: {
  title: string;
  lastUpdated: string;
  description?: string;
  children: ReactNode;
}) {
  const articleRef = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const root = articleRef.current;
    if (!root) return;

    const headings = Array.from(root.querySelectorAll<HTMLHeadingElement>("h2[id]"));
    setToc(headings.map((h) => ({ id: h.id, label: h.textContent ?? "" })));
    if (headings[0]) setActive(headings[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-128px 0px -65% 0px", threshold: 0 },
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, []);

  return (
    <PageShell>
      {/* hero band */}
      <section id="legal-top" className="px-6 pt-32 sm:pt-36">
        <motion.div
          className="mx-auto max-w-[1200px]"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#a29daf]">
            <a href="/" className="transition-colors hover:text-[#1a1a2e]">Home</a>
            <ChevronRight className="h-3.5 w-3.5 text-[#c9c6d4]" />
            <span className="text-[#4a4a58]">{title}</span>
          </nav>

          {/* title carries the site aurora wash behind it */}
          <div className="relative mt-6 inline-block">
            <HeroAurora />
            <h1
              className="relative z-10 text-[#1a1a2e]"
              style={{ fontWeight: 700, fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              {title}
            </h1>
          </div>

          {description ? (
            <p className="relative z-10 mt-5 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">{description}</p>
          ) : null}

          <div
            className="mt-7 inline-block rounded-full p-[5px]"
            style={{ background: "#ffffff", boxShadow: BTN_RING }}
          >
            <span
              className="inline-flex rounded-full px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white"
              style={{ background: BTN_BG, boxShadow: BTN_INNER }}
            >
              Last updated {lastUpdated}
            </span>
          </div>
        </motion.div>
      </section>

      {/* body */}
      <section className="px-6 pb-28 pt-12 md:pt-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-16">
          {/* sticky table of contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[22px] bg-white p-5" style={cardStyle}>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a29daf]">
                On this page
              </p>
              <nav aria-label="Table of contents">
                <ul className="space-y-0.5 border-l border-[rgba(176,172,192,0.4)]">
                  {toc.map((item) => {
                    const isActive = active === item.id;
                    return (
                      <li key={item.id} className="-ml-px">
                        <a
                          href={`#${item.id}`}
                          className={[
                            "block border-l-2 py-1.5 pl-4 text-[13px] leading-snug transition-colors",
                            isActive
                              ? "border-[#1a1a2e] font-semibold text-[#1a1a2e]"
                              : "border-transparent text-[#8b8794] hover:border-[#c9c6d4] hover:text-[#1a1a2e]",
                          ].join(" ")}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </aside>

          {/* content */}
          <div className="min-w-0">
            <div
              ref={articleRef}
              className="legal-body rounded-[26px] bg-white p-7 text-[16px] leading-7 text-[#4a4a58] sm:p-10 md:p-12"
              style={cardStyle}
            >
              {children}
            </div>

            {/* contact CTA */}
            <div className="mt-10 rounded-[26px] bg-white p-7 sm:p-9" style={cardStyle}>
              <h2 className="text-[19px] font-bold tracking-[-0.01em] text-[#1a1a2e]">Questions about this page?</h2>
              <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-[#6e6e78]">
                We are happy to clarify anything, reach out and our team will get back to you
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="/contact" compact icon={<ArrowUpRight size={16} strokeWidth={2.2} />}>
                  Contact us
                </PrimaryButton>
                <PrimaryButton
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=security@dynoz.ai"
                  variant="secondary"
                  compact
                  icon={<Mail size={15} strokeWidth={2} />}
                >
                  security@dynoz.ai
                </PrimaryButton>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#legal-top"
                className="inline-flex items-center gap-1.5 text-[16px] font-medium text-[#6e6e78] transition-colors hover:text-[#1a1a2e]"
              >
                <ArrowUp size={15} strokeWidth={2.2} /> Back to top
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/** Pastel aurora with frosted vertical slats — the same wash used behind the home tagline. */
function HeroAurora() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[240%] w-[150%] max-w-[960px] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 66%, transparent 88%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 22%, #000 66%, transparent 88%)",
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
      <span
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0) 80px, rgba(255,255,255,0.7) 80px, rgba(255,255,255,0.7) 81.25px, rgba(255,255,255,0) 81.25px, rgba(255,255,255,0) 96px)",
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
  );
}

/* ---------- Typography primitives ---------- */

export function H2({ children }: { children: ReactNode }) {
  const id = typeof children === "string" ? slugify(children) : undefined;
  return (
    <h2
      id={id}
      className="mt-14 scroll-mt-28 border-t border-[rgba(176,172,192,0.32)] pt-10 text-[20px] font-bold tracking-[-0.01em] text-[#1a1a2e] first:mt-0 first:border-t-0 first:pt-0 md:text-[23px]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 mb-2 text-[16px] font-semibold text-[#1a1a2e] md:text-[17px]">{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 first:mt-3">{children}</p>;
}

/** Highlighted "In Short" / summary callout. */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <div
      className="mt-4 rounded-r-xl border-l-[3px] border-[#4d4a6e] px-4 py-3 text-[16px] text-[#4a4a58]"
      style={{ background: "#f4f3f7" }}
    >
      {children}
    </div>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="mt-4 space-y-2 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-0 [&>li]:before:font-semibold [&>li]:before:text-[#a29daf] [&>li]:before:content-['›']">
      {children}
    </ul>
  );
}

export function OL({ children }: { children: ReactNode }) {
  return <ol className="mt-4 list-decimal space-y-2 pl-6 marker:text-[#a29daf]">{children}</ol>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  let finalHref = href;
  let external = href.startsWith("http");
  if (href.startsWith("mailto:")) {
    const email = href.slice("mailto:".length).split("?")[0];
    finalHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
    external = true;
  }
  return (
    <a
      href={finalHref}
      className="font-medium text-[#1a1a2e] underline underline-offset-2 transition-colors hover:text-[#6e6e78] break-words"
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
