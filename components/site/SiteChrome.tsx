"use client";

import { useState, useEffect, type ElementType } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "@/components/ui/button";

/* ---------- Logo (Dynoz mark + wordmark) ---------- */
export function Logo() {
  return (
    <a href="/" aria-label="Dynoz home" className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dynoz-logo.png" alt="Dynoz" style={{ height: 30, width: "auto", display: "block" }} />
      <span className="text-[28px] font-bold leading-none text-[#1a1a2e]" style={{ letterSpacing: "0.02em", fontFamily: "'Outfit', sans-serif" }}>
        DYNOZ
      </span>
    </a>
  );
}

/* ---------- Book a Demo button (site-theme neumorphic ring + dark pill) ---------- */
export function DemoButton({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <PrimaryButton
      href="/contact"
      compact={compact}
      className={className}
      trailingIcon={<ArrowUpRight size={16} strokeWidth={2.2} />}
    >
      Book a Demo
    </PrimaryButton>
  );
}

/* ---------- Navbar (top bar → floating glass pill on scroll) ---------- */
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Industry", href: "/#industries" },
  { label: "Contact", href: "/contact" },
];

function NavLink({ label, href }: { label: string; href: string }) {
  const pathname = usePathname();
  const active = href.startsWith("/") && !href.includes("#") && pathname === href;
  return (
    <motion.a
      href={href}
      aria-current={active ? "page" : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-200 ${
        active ? "text-white" : "text-[#4a4a58] hover:bg-[#1a1a2e] hover:text-white"
      }`}
      style={active ? { background: "#1a1a2e" } : undefined}
    >
      {label}
    </motion.a>
  );
}

export function Navbar() {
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

            {/* nav links centered on the page axis, independent of logo/CTA width */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <div className="pointer-events-auto flex items-center gap-1">
                {NAV_LINKS.map((l) => (
                  <NavLink key={l.label} label={l.label} href={l.href} />
                ))}
              </div>
            </div>

            <DemoButton compact />
          </motion.nav>
        )}
      </AnimatePresence>

      {/* once scrolling starts the whole nav collapses into a floating glass pill */}
      <AnimatePresence>
        {scrolled && (
          <div className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center lg:flex">
            <motion.div
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-center gap-40 rounded-b-[26px] pb-3 pl-6 pr-2.5 pt-2.5"
              style={{ ...glass, transformOrigin: "center top" }}
            >
              <Logo />
              <div className="flex items-center gap-3">
                {NAV_LINKS.map((l) => (
                  <NavLink key={l.label} label={l.label} href={l.href} />
                ))}
              </div>
              <DemoButton compact />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Footer ---------- */
const FOOTER_GROUPS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Partners", href: "/partners" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Industry", href: "/#industries" },
      { label: "Contact", href: "/contact" },
      { label: "Trust Center", href: "/trust-center" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

const FOOT_PANEL = {
  background: "#ffffff",
  border: "1px solid rgba(255,255,255,0.6)",
  boxShadow: "0 24px 60px -28px rgba(0,0,0,0.65), inset 0 1px 1px rgba(255,255,255,0.9)",
} as const;

function FootLine({ icon: Icon, href, label }: { icon: ElementType; href: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-2.5 text-[14.5px] font-medium text-[#4a4a58] transition-colors hover:text-[#1a1a2e]"
    >
      <Icon size={17} strokeWidth={2} className="shrink-0 text-[#1a1a2e]" />
      {label}
    </a>
  );
}

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden p-6 md:p-8"
      style={{ background: "#101019", borderTop: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Outfit', sans-serif" }}
    >
      <motion.div
        className="relative z-10 w-full"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-90px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="rounded-[28px] p-8 sm:p-10" style={FOOT_PANEL}>
          <div className="flex flex-col gap-20 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            {/* brand + direct lines */}
            <div className="max-w-md">
              <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-[#6e6e78]">
              AI voice operations for hospitality and travel, where service meets intelligence
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <FootLine icon={Mail} href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@dynoz.ai" label="contact@dynoz.ai" />
              <FootLine icon={Phone} href="tel:+919821505063" label="+91 9821505063" />
            </div>
          </div>

            {/* link sections */}
            <div className="grid grid-cols-3 gap-4 sm:gap-16">
              {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a29daf]">{group.title}</h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-1 text-[14.5px] text-[#4a4a58] transition-colors hover:text-[#1a1a2e]"
                      >
                        {l.label}
                        <ArrowUpRight
                          size={14}
                          strokeWidth={2.2}
                          className="translate-y-px opacity-0 transition-all duration-200 group-hover:opacity-60"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              ))}
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[rgba(255,255,255,0.45)]">© 2026 Centora Technologies Private Limited, All rights reserved</p>
          <p className="text-[13px] font-medium text-[rgba(255,255,255,0.6)]">Where Service Meets Intelligence</p>
        </div>
      </motion.div>
    </footer>
  );
}
