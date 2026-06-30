"use client";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Link2, Grid2x2, User, RefreshCw, Brain, Clock } from "lucide-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { DynozGlobe } from "@/components/dynoz-globe";
import { LayoutTextFlip } from "@/components/ui/layout-text-flip";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

function DynozLogo() {
  return (
    <div className="flex items-center gap-2">
      <img
        src="/dynoz-logo.png"
        alt="Dynoz logo"
        style={{ height: 38, width: "auto", display: "block" }}
      />
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "1.8rem", letterSpacing: "-0.02em", lineHeight: 1 }}>Dynoz</span>
    </div>
  );
}

function Petal({ style }: { style: React.CSSProperties }) {
  return (
    <div
      style={{
        width: 18,
        height: 28,
        borderRadius: "60% 40% 60% 40% / 60% 60% 40% 40%",
        background: "rgba(80,70,60,0.13)",
        ...style,
      }}
    />
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: 280, maxWidth: "100%" }}>
      {/* Petals */}
      <Petal style={{ position: "absolute", top: -12, left: 10, transform: "rotate(-30deg)" }} />
      <Petal style={{ position: "absolute", top: -8, right: 14, transform: "rotate(25deg)" }} />
      <Petal style={{ position: "absolute", bottom: 40, left: -10, transform: "rotate(20deg)" }} />
      <Petal style={{ position: "absolute", bottom: 50, right: -8, transform: "rotate(-15deg)" }} />

      {/* Phone frame */}
      <div
        className="relative overflow-hidden bg-white"
        style={{
          borderRadius: 46,
          border: "10px solid #1a1a1a",
          boxShadow: "0 0 0 1px #333, 0 24px 60px rgba(0,0,0,0.2)",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        {/* Status bar */}
        <div className="flex items-center justify-between px-6 pt-3 pb-1 bg-white" style={{ fontSize: 12, fontWeight: 600 }}>
          <span>9:41</span>
          <div style={{ width: 80, height: 22, background: "#1a1a1a", borderRadius: 12, position: "absolute", left: "50%", transform: "translateX(-50%)", top: 8 }} />
          <div className="flex gap-1 items-center">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><rect x="0" y="3" width="3" height="7" rx="1" fill="#131217"/><rect x="4" y="2" width="3" height="8" rx="1" fill="#131217"/><rect x="8" y="0" width="3" height="10" rx="1" fill="#131217"/><rect x="12" y="0" width="2" height="10" rx="1" fill="#131217" opacity="0.3"/></svg>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><rect x="0.5" y="0.5" width="13" height="9" rx="2" stroke="#131217" strokeWidth="1"/><rect x="2" y="2" width="8" height="6" rx="1" fill="#131217"/><rect x="14" y="3" width="2" height="4" rx="1" fill="#131217" opacity="0.4"/></svg>
          </div>
        </div>

        {/* App header */}
        <div className="flex items-center justify-between px-4 py-2 bg-white">
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-xs font-bold">‹ 2</div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center mb-0.5 overflow-hidden">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <circle cx="11" cy="11" r="4" fill="white" />
                <ellipse cx="11" cy="4.5" rx="2" ry="3.5" fill="white" opacity="0.4" />
                <ellipse cx="11" cy="17.5" rx="2" ry="3.5" fill="white" opacity="0.4" />
                <ellipse cx="4.5" cy="11" rx="3.5" ry="2" fill="white" opacity="0.4" />
                <ellipse cx="17.5" cy="11" rx="3.5" ry="2" fill="white" opacity="0.4" />
              </svg>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600 }}>Orchid ›</span>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#131217" strokeWidth="2"><path d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"/></svg>
        </div>

        {/* Chat area */}
        <div className="px-3 py-4 bg-white min-h-[280px]">
          <div className="text-center text-gray-400 mb-3" style={{ fontSize: 11 }}>Today 8:05 AM</div>
          {/* User bubble */}
          <div className="flex justify-end mb-2">
            <div
              className="px-3 py-2 text-white rounded-2xl rounded-br-sm"
              style={{ background: "#007AFF", fontSize: 14, maxWidth: "75%" }}
            >
              ok i need aruba. like soon 🙋
            </div>
          </div>
          {/* Orchid reply */}
          <div className="flex justify-start">
            <div
              className="px-3 py-2 rounded-2xl rounded-bl-sm"
              style={{ background: "#E9E9EB", fontSize: 14, maxWidth: "75%", color: "#131217" }}
            >
              say less. found a villa in palm beach. private pool, 3 min from the sand.
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div className="flex items-center gap-2 px-3 py-3 bg-white border-t border-gray-100">
          <div className="flex items-center justify-center w-7 h-7 rounded-full border border-gray-300 text-gray-500 text-lg leading-none">+</div>
          <div className="flex-1 rounded-full border border-gray-300 px-3 py-1.5 text-gray-400" style={{ fontSize: 13 }}>iMessage</div>
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-500 text-white">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppIcon({ label, color, children }: { label: string; color: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
        style={{ background: color }}
      >
        {children}
      </div>
    </div>
  );
}

function IntegrationCard() {
  return (
    <div
      className="relative rounded-2xl overflow-hidden flex items-center justify-center"
      style={{
        width: "100%",
        maxWidth: 420,
        aspectRatio: "4/3",
        background: "linear-gradient(135deg, #1a2744 0%, #1e3a5f 40%, #2d1b69 100%)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
      }}
    >
      {/* Bokeh blobs */}
      <div style={{ position: "absolute", top: "20%", left: "20%", width: 120, height: 120, borderRadius: "50%", background: "rgba(100,180,255,0.15)", filter: "blur(30px)" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "20%", width: 100, height: 100, borderRadius: "50%", background: "rgba(200,100,255,0.12)", filter: "blur(25px)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 80, height: 80, borderRadius: "50%", background: "rgba(255,200,100,0.08)", filter: "blur(20px)" }} />

      {/* Floating app icons */}
      <div className="relative z-10 grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)", padding: "24px" }}>
        {/* Gmail */}
        <div style={{ gridColumn: 1, gridRow: 1 }}>
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <svg width="26" height="20" viewBox="0 0 26 20" fill="none"><path d="M1 3.5L13 12 25 3.5" stroke="#EA4335" strokeWidth="1.5"/><rect x="1" y="3" width="24" height="14" rx="2" stroke="#ccc" strokeWidth="1" fill="white"/><path d="M1 4l12 8.5L25 4" stroke="#EA4335" strokeWidth="1.5"/></svg>
          </div>
        </div>
        {/* Razorpay-style R */}
        <div style={{ gridColumn: 2, gridRow: 1 }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-white">
            <span style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 18, color: "#2563EB" }}>R</span>
          </div>
        </div>
        {/* Notion N */}
        <div style={{ gridColumn: 3, gridRow: 1 }}>
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <span style={{ fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 20, color: "#131217" }}>N</span>
          </div>
        </div>
        {/* HubSpot */}
        <div style={{ gridColumn: 1, gridRow: 2 }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "#FF7A59" }}>
            <span style={{ color: "white", fontWeight: 700, fontSize: 13 }}>HS</span>
          </div>
        </div>
        {/* Orchid center */}
        <div style={{ gridColumn: 2, gridRow: 2 }}>
          <div className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center shadow-lg">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="4" fill="white" />
              <ellipse cx="11" cy="4.5" rx="2" ry="3.5" fill="white" opacity="0.4" />
              <ellipse cx="11" cy="17.5" rx="2" ry="3.5" fill="white" opacity="0.4" />
              <ellipse cx="4.5" cy="11" rx="3.5" ry="2" fill="white" opacity="0.4" />
              <ellipse cx="17.5" cy="11" rx="3.5" ry="2" fill="white" opacity="0.4" />
            </svg>
          </div>
        </div>
        {/* Figma */}
        <div style={{ gridColumn: 3, gridRow: 2 }}>
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
              <path d="M5 13a5 5 0 015-5v10a5 5 0 01-5-5z" fill="#1ABCFE"/>
              <path d="M10 8H5a5 5 0 010-10h5v10z" fill="#FF7262"/>
              <path d="M10 8h5a5 5 0 010 10H10V8z" fill="#A259FF"/>
              <path d="M10 18v8a5 5 0 010-8z" fill="#0ACF83"/>
              <path d="M10-2h5a5 5 0 010 10H10V-2z" fill="#F24E1E"/>
            </svg>
          </div>
        </div>
        {/* Dropbox */}
        <div style={{ gridColumn: 1, gridRow: 3 }}>
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <svg width="22" height="20" viewBox="0 0 22 20" fill="none"><path d="M5.5 1L0 4.5l5.5 3.5 5.5-3.5L5.5 1z" fill="#0061FF"/><path d="M16.5 1L11 4.5l5.5 3.5 5.5-3.5L16.5 1z" fill="#0061FF"/><path d="M0 11.5L5.5 8 11 11.5 5.5 15 0 11.5z" fill="#0061FF"/><path d="M11 11.5l5.5-3.5 5.5 3.5-5.5 3.5L11 11.5z" fill="#0061FF"/><path d="M5.5 16.5L11 13l5.5 3.5L11 20l-5.5-3.5z" fill="#0061FF"/></svg>
          </div>
        </div>
        {/* Discord */}
        <div style={{ gridColumn: 2, gridRow: 3 }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "#5865F2" }}>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="white"><path d="M18.59 1.32A18.15 18.15 0 0014 0a.07.07 0 00-.07.04c-.18.32-.38.73-.52 1.06a16.76 16.76 0 00-5.02 0A11.1 11.1 0 008.07.04.07.07 0 008 0a18.19 18.19 0 00-4.6 1.32.06.06 0 00-.03.03C.49 5.56-.3 9.68.09 13.74c.01.02.02.05.04.06a18.26 18.26 0 005.5 2.78.07.07 0 00.08-.03c.42-.58.8-1.18 1.12-1.82a.07.07 0 00-.04-.1 12.02 12.02 0 01-1.72-.82.07.07 0 010-.12c.12-.08.23-.17.34-.25a.07.07 0 01.07-.01c3.6 1.64 7.5 1.64 11.06 0a.07.07 0 01.07.01c.11.08.23.17.34.25a.07.07 0 010 .12c-.55.32-1.12.59-1.72.82a.07.07 0 00-.04.1c.33.63.71 1.24 1.12 1.82a.07.07 0 00.08.03 18.2 18.2 0 005.51-2.78.07.07 0 00.04-.06c.46-4.72-.77-8.82-3.27-12.45a.06.06 0 00-.03-.03zM7.34 11.26c-1.08 0-1.97-.99-1.97-2.21s.87-2.21 1.97-2.21c1.11 0 1.99 1 1.97 2.21 0 1.22-.87 2.21-1.97 2.21zm7.33 0c-1.08 0-1.97-.99-1.97-2.21s.87-2.21 1.97-2.21c1.11 0 1.99 1 1.97 2.21 0 1.22-.86 2.21-1.97 2.21z"/></svg>
          </div>
        </div>
        {/* Slack */}
        <div style={{ gridColumn: 3, gridRow: 3 }}>
          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <path d="M5.5 13.5a2 2 0 11-4 0 2 2 0 014 0zm0 0H9m4.5-9a2 2 0 110-4 2 2 0 010 4zm0 0V8m4 5.5a2 2 0 114 0 2 2 0 01-4 0zm0 0H9M8.5 9h5" stroke="#E01E5A" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function DarkChatCard({ messages }: { messages: { text: string; role: "user" | "bot"; image?: string }[] }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden"
      style={{
        width: "100%",
        maxWidth: 420,
        background: "linear-gradient(135deg, #1a2744 0%, #1e3a5f 50%, #2d1b69 100%)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
        padding: "24px 20px",
      }}
    >
      <div style={{ position: "absolute", top: "10%", left: "30%", width: 160, height: 160, borderRadius: "50%", background: "rgba(100,180,255,0.1)", filter: "blur(40px)" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "20%", width: 120, height: 120, borderRadius: "50%", background: "rgba(200,100,255,0.08)", filter: "blur(30px)" }} />

      <div className="relative z-10 flex flex-col gap-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="px-3 py-2 rounded-2xl text-sm leading-relaxed"
              style={{
                background: m.role === "user" ? "#007AFF" : "rgba(255,255,255,0.1)",
                color: "white",
                maxWidth: "82%",
                backdropFilter: m.role === "bot" ? "blur(10px)" : undefined,
                border: m.role === "bot" ? "1px solid rgba(255,255,255,0.1)" : undefined,
              }}
            >
              {m.image && (
                <img
                  src={m.image}
                  alt="shared"
                  className="w-full rounded-lg mb-2 object-cover"
                  style={{ maxHeight: 120 }}
                />
              )}
              {m.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureRow({
  heading,
  body,
  features,
  visual,
  reverse = false,
}: {
  heading: string;
  body: string;
  features: { icon: React.ReactNode; label: string }[];
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`flex flex-col md:flex-row items-center gap-10 lg:gap-16 ${reverse ? "md:flex-row-reverse" : ""}`}>
      {/* Text side */}
      <div className="flex-1 flex flex-col gap-5">
        <h2 style={{ fontFamily: "Cormorant Garamond, Georgia, serif", fontWeight: 600, fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: 1.15, color: "#131217" }}>
          {heading}
        </h2>
        <p className="text-gray-500 leading-relaxed" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.95rem" }}>{body}</p>
        <ul className="flex flex-col gap-3">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-600" style={{ fontFamily: "Inter, sans-serif", fontSize: "0.9rem" }}>
              <span className="text-gray-400">{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>
        <div className="mt-2">
          <button
            className="px-5 py-2.5 rounded-full text-white text-sm font-medium transition hover:opacity-80"
            style={{ background: "#131217", fontFamily: "Inter, sans-serif" }}
          >
            Book a Demo
          </button>
        </div>
      </div>
      {/* Visual side */}
      <div className="flex-1 flex justify-center">{visual}</div>
    </div>
  );
}

const RESTAURANT_IMG = "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=400";

const NAV_LINKS = ["Enterprise", "Blog", "Case Studies", "Contact Us"];

const LANGUAGES = [
  { hi: "Hello", name: "English" },
  { hi: "Hola", name: "Spanish" },
  { hi: "Bonjour", name: "French" },
  { hi: "नमस्ते", name: "Hindi" },
  { hi: "你好", name: "Chinese" },
  { hi: "مرحبا", name: "Arabic" },
  { hi: "こんにちは", name: "Japanese" },
  { hi: "안녕하세요", name: "Korean" },
  { hi: "Olá", name: "Portuguese" },
  { hi: "Ciao", name: "Italian" },
  { hi: "Hallo", name: "German" },
  { hi: "Привет", name: "Russian" },
  { hi: "Xin chào", name: "Vietnamese" },
  { hi: "สวัสดี", name: "Thai" },
];

function MultilingualMarquee() {
  return (
    <div className="mt-36 mb-24 w-full">
      <p className="text-center text-[13px] font-medium uppercase tracking-[0.18em] text-gray-400 mb-2">
        Supports 30+ languages
      </p>
      <div
        className="w-full overflow-hidden"
        style={{
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
          maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="flex w-max marquee-track items-center">
        {[...LANGUAGES, ...LANGUAGES].map((l, i) => (
          <span
            key={i}
            className="shrink-0 whitespace-nowrap text-[45px] font-medium text-gray-400 mr-24"
            style={{ letterSpacing: "-0.03em" }}
          >
            {l.hi}
          </span>
        ))}
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    {/* dark boundary that frames the whole screen once you scroll */}
    {/* black matte: everything outside the rounded content window is black (incl. the screen corners) */}
    <div
      aria-hidden
      className="pointer-events-none fixed z-40 transition-all duration-500 ease-out"
      style={{
        inset: scrolled ? 12 : 0,
        opacity: scrolled ? 1 : 0,
        borderRadius: scrolled ? 28 : 0,
        // outer matte fills everything black; the inset shadow feathers the black softly into the white content
        boxShadow: "0 0 0 100vmax #0a0a0a, inset 0 0 60px 14px rgba(10,10,10,0.45)",
      }}
    />
    <div className="fixed top-0 inset-x-0 z-50">
      {/* centering wrapper — adds the floating gap when scrolled */}
      <div className="flex justify-center transition-all duration-300 ease-out">
        <nav
          className={`relative z-50 w-full grid grid-cols-[auto_1fr_auto] items-center transition-all duration-300 ease-out ${
            scrolled
              ? "px-7 rounded-b-[28px] bg-[#0a0a0a] text-white"
              : "px-6 md:px-10 bg-transparent"
          }`}
          style={{
            maxWidth: scrolled ? 1120 : 1700,
            height: scrolled ? 58 : 64,
            // the frame's black border continues down the navbar's left/right and under its bottom (notch)
            borderLeft: scrolled ? "12px solid #0a0a0a" : "0 solid transparent",
            borderRight: scrolled ? "12px solid #0a0a0a" : "0 solid transparent",
            borderBottom: scrolled ? "12px solid #0a0a0a" : "0 solid transparent",
          }}
        >
          {/* concave fillets: smoothly blend the top frame edge into the navbar's outer sides */}
          {scrolled && (
            <>
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 -translate-x-full"
                style={{ background: "radial-gradient(circle at bottom right, transparent 14px, #0a0a0a 14px)" }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 translate-x-full"
                style={{ background: "radial-gradient(circle at bottom left, transparent 14px, #0a0a0a 14px)" }}
              />
            </>
          )}
          <DynozLogo />

          {/* Center links */}
          <div
            className={`hidden md:flex items-center justify-center gap-9 text-[15px] font-medium transition-colors ${
              scrolled ? "text-gray-300" : "text-gray-600"
            }`}
            style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.01em" }}
          >
            {NAV_LINKS.map((l) => (
              <a key={l} href="#" className={`transition-colors ${scrolled ? "hover:text-white" : "hover:text-gray-950"}`}>{l}</a>
            ))}
          </div>

          {/* Right actions */}
          <div className="col-start-3 flex items-center justify-end gap-5">
            <a
              href="#"
              className={`hidden md:inline text-[15px] font-medium transition-colors ${
                scrolled ? "text-gray-300 hover:text-white" : "text-gray-700 hover:text-gray-950"
              }`}
              style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.01em" }}
            >
              Sign in
            </a>
            <HoverBorderGradient
              as="button"
              containerClassName="rounded-full hidden md:block"
              className={`group inline-flex items-center gap-1.5 px-[18px] py-2 text-[15px] font-medium transition-colors ${
                scrolled ? "!bg-white !text-black" : ""
              }`}
              style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.01em" }}
            >
              Book a Demo
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </HoverBorderGradient>

            <button className="md:hidden p-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden absolute top-[72px] left-3 right-3 z-50 flex flex-col gap-4 px-6 py-5 rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-black/5 text-[16px] font-medium text-gray-700"
          style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.01em" }}
        >
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" className="hover:text-gray-950" onClick={() => setMobileOpen(false)}>{l}</a>
          ))}
          <div className="flex gap-3 pt-2">
            <button className="px-4 py-2 rounded-full text-white" style={{ background: "#131217" }}>Book a Demo</button>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "Inter, sans-serif", background: "#f6f5f2", color: "#131217", overflowX: "hidden" }}>

      <Navbar />

      {/* HERO — clean white theme with animated background beams */}
      <div className="relative min-h-screen w-full overflow-hidden py-16" style={{ background: "#f6f5f2" }}>
        {/* animated beams (recolored to the brand palette so they read on white) */}
        <BackgroundBeams />
        {/* original soft aurora light, layered above the beams */}
        <AuroraBackground className="absolute inset-0 h-full min-h-0 bg-transparent">
          <></>
        </AuroraBackground>
        {/* fade the bottom edge into the page background for a seamless seam */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
          style={{ height: 220, background: "linear-gradient(to bottom, rgba(246,245,242,0) 0%, #f6f5f2 100%)" }}
        />
        <section className="relative z-10 flex flex-col items-center text-center px-6 pt-12">
        {/* soft backdrop: hides the beam lines directly behind the tagline, fades out at the edges */}
        <div
          className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 -z-10"
          style={{
            width: "min(880px, 94vw)",
            height: 560,
            background: "radial-gradient(ellipse at center, #f6f5f2 0%, #f6f5f2 42%, rgba(246,245,242,0) 74%)",
          }}
        />
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}
        >
          <span
            className="px-1.5 py-0.5 rounded text-white text-xs font-bold"
            style={{ background: "#131217", letterSpacing: "0.05em" }}
          >
            NEW
          </span>
          <span className="text-gray-600">Built for hospitality</span>
        </div>

        {/* Headline */}
        <h1
          className="mx-auto max-w-6xl flex flex-col items-center gap-y-3"
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontWeight: 500,
            fontSize: "clamp(3.4rem, 8.5vw, 6.4rem)",
            lineHeight: 1.04,
            letterSpacing: "-0.01em",
            color: "#131217",
          }}
        >
          <span>Where service</span>
          <span className="flex items-center justify-center gap-x-3 whitespace-nowrap">
            <span>meets</span>
            <LayoutTextFlip
              text=""
              words={["Intelligence", "Automation", "Hospitality", "Efficiency"]}
              duration={2500}
            />
          </span>
        </h1>

        <p className="mt-5 max-w-md text-gray-500 leading-relaxed" style={{ fontSize: "1rem" }}>
          Dynoz is an AI operations layer built for hospitality and travel.
        </p>

        <div className="mt-7">
          <button
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-medium transition hover:opacity-80"
            style={{ background: "#131217" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="2" width="14" height="12" rx="3" stroke="white" strokeWidth="1.5"/>
              <path d="M1 5h14" stroke="white" strokeWidth="1.5"/>
              <circle cx="5" cy="9" r="1.5" fill="white"/>
              <circle cx="11" cy="9" r="1.5" fill="white"/>
            </svg>
            Book a Demo
          </button>
        </div>

        {/* Rotating earth horizon (full-bleed, edge to edge) */}
        <div className="relative left-1/2 -mt-16 w-screen -translate-x-1/2">
          <DynozGlobe />
        </div>

        {/* Multilingual infinite marquee */}
        <MultilingualMarquee />
        </section>
      </div>

      {/* FEATURE SECTIONS */}
      <div className="flex flex-col gap-0">
        {/* Divider */}
        <div className="w-full flex justify-center gap-2 py-2 mb-8">
          {[0,1,2,3,4].map(i => (
            <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-gray-400" : "bg-gray-200"}`} />
          ))}
        </div>

        {/* Section 1: Connect with your stack */}
        <section className="px-6 md:px-16 lg:px-24 py-16">
          <FeatureRow
            heading="Connect with your stack."
            body="Orchid learns the way you work, with your tools. Not the other way around."
            features={[
              { icon: <Link2 size={15} />, label: "Connect once, it just works" },
              { icon: <Grid2x2 size={15} />, label: "Pulls from all your apps" },
              { icon: <User size={15} />, label: "A hundred tools, one assistant" },
            ]}
            visual={<IntegrationCard />}
          />
        </section>

        <div className="w-full flex justify-center gap-2 py-2 mb-8">
          {[0,1,2,3,4].map(i => (
            <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === 1 ? "bg-gray-400" : "bg-gray-200"}`} />
          ))}
        </div>

        {/* Section 2: Automate your life using habits */}
        <section className="px-6 md:px-16 lg:px-24 py-16">
          <FeatureRow
            reverse
            heading="Automate your life using habits."
            body="Set up any habit just by asking. Anything from a daily news digest to a calorie tracker you text pictures of."
            features={[
              { icon: <RefreshCw size={15} />, label: "Set it once, it repeats" },
              { icon: <User size={15} />, label: "Your routines, on autopilot" },
              { icon: <Clock size={15} />, label: "Runs while you sleep" },
            ]}
            visual={
              <div
                className="w-full rounded-2xl"
                style={{
                  maxWidth: 420,
                  aspectRatio: "4/3",
                  background: "#ffffff",
                  border: "1px solid rgba(0,0,0,0.08)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                }}
              />
            }
          />
        </section>

        <div className="w-full flex justify-center gap-2 py-2 mb-8">
          {[0,1,2,3,4].map(i => (
            <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === 2 ? "bg-gray-400" : "bg-gray-200"}`} />
          ))}
        </div>

        {/* Section 3: Your second brain */}
        <section className="px-6 md:px-16 lg:px-24 py-16">
          <FeatureRow
            heading="Your second brain."
            body="The one who knows your kid's allergy, where you parked. Tell Orchid once and it never forgets."
            features={[
              { icon: <Brain size={15} />, label: "Never forgets a detail" },
              { icon: <ArrowRight size={15} />, label: "Recalls it the second you need it" },
              { icon: <User size={15} />, label: "Remembers what matters to you" },
            ]}
            visual={
              <DarkChatCard
                messages={[
                  { role: "user", text: "What was that restaurant we loved for our anniversary?" },
                  { role: "bot", image: RESTAURANT_IMG, text: "Tartine, last march you had the morning bun 🥐" },
                ]}
              />
            }
          />
        </section>
      </div>

      {/* CTA BANNER */}
      <section className="mx-4 md:mx-12 lg:mx-20 mb-12 rounded-3xl overflow-hidden relative flex items-center justify-center" style={{ minHeight: 220 }}>
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #1a2744 0%, #1e3a5f 50%, #2d1b69 100%)",
          }}
        />
        <div style={{ position: "absolute", top: "20%", left: "25%", width: 200, height: 200, borderRadius: "50%", background: "rgba(100,180,255,0.12)", filter: "blur(50px)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "25%", width: 160, height: 160, borderRadius: "50%", background: "rgba(200,100,255,0.1)", filter: "blur(40px)" }} />
        <div className="relative z-10 flex flex-col items-center gap-5 text-center px-6 py-14">
          <button
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition hover:opacity-90"
            style={{ background: "white", color: "#131217" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="2" width="14" height="12" rx="3" stroke="#131217" strokeWidth="1.5"/>
              <path d="M1 5h14" stroke="#131217" strokeWidth="1.5"/>
              <circle cx="5" cy="9" r="1.5" fill="#131217"/>
              <circle cx="11" cy="9" r="1.5" fill="#131217"/>
            </svg>
            Book a Demo
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-16 py-12 border-t border-gray-200">
        <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between">
          <div>
            <DynozLogo />
          </div>

          <div className="flex flex-wrap gap-10 md:gap-16 text-sm">
            {/* Social */}
            <div>
              <h4 className="font-medium mb-3 text-gray-800">Social</h4>
              <ul className="flex flex-col gap-2 text-gray-500">
                <li><a href="#" className="hover:text-gray-800 transition">X (formerly Twitter)</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">LinkedIn</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Discord</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-medium mb-3 text-gray-800">Company</h4>
              <ul className="flex flex-col gap-2 text-gray-500">
                <li><a href="#" className="hover:text-gray-800 transition">Blog</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Brand</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">FAQ</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Tools */}
            <div>
              <h4 className="font-medium mb-3 text-gray-800">Tools</h4>
              <ul className="flex flex-col gap-2 text-gray-500">
                <li><a href="#" className="hover:text-gray-800 transition">Gmail</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Google Calendar</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Google Drive</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Granola</a></li>
                <li><a href="#" className="hover:text-gray-800 transition">Sentry</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
