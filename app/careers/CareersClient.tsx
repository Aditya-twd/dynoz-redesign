"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Target,
  Layers,
  SlidersHorizontal,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Phone,
  MessagesSquare,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { PrimaryButton } from "@/components/ui/button";
import SocialCards from "@/components/ui/card-fan-carousel";
import { JOBS, type Job } from "./jobs";
import { IconTile } from "@/components/site/IconTile";
import { Eyebrow } from "@/components/site/Eyebrow";
import { ApplyDialog } from "./ApplyDialog";
import { CARD, BTN_BG, BTN_INNER } from "@/components/site/tokens";

// plain black accent for small dots/badges — no gradient, no white background
const ACCENT = "#1a1a2e";

const EASE = [0.22, 1, 0.36, 1] as const;

// filter-pill tokens — white ring + inner pill (careers-only)
const FILTER_RING = "5px 5px 13px rgba(176,172,192,0.6), -5px -5px 13px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
const FILTER_SECONDARY = "inset 0 1px 1px rgba(255,255,255,0.9), 0 1px 2px rgba(84,78,104,0.12)";

const TALENT_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=contact@dynoz.ai&su=Talent%20Network%20-%20Your%20Name";

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">{title}</h2>
      {lead && <p className="mt-3 max-w-[540px] text-[16px] leading-relaxed text-[#6e6e78]">{lead}</p>}
    </div>
  );
}

const VALUES = [
  { icon: Target, title: "Ownership by Design", desc: "Real responsibility and visible impact from day one" },
  { icon: Layers, title: "Engineering First", desc: "Reliability and maintainability over shortcuts" },
  { icon: SlidersHorizontal, title: "Flexible by Default", desc: "Manage your own time, work where you do your best" },
];

const HIRING = [
  { icon: FileText, title: "Apply", desc: "Send your resume and a short note" },
  { icon: Phone, title: "Intro call", desc: "A relaxed chat about you and the role" },
  { icon: MessagesSquare, title: "Deep dive", desc: "Meet the team, work through real problems" },
  { icon: Sparkles, title: "Offer", desc: "We move fast and keep you in the loop" },
];

const UNSPLASH = (id: string) => `https://images.unsplash.com/photo-${id}?w=500&h=760&fit=crop`;
// 7 cards so the fan uses the symmetric preset (true centre card, 3 on each side)
const PERK_CARDS = [
  { imgUrl: UNSPLASH("1506744038136-46273834b3fb"), title: "High ownership", subtitle: "Real responsibility from day one", alt: "Mountain landscape" },
  { imgUrl: UNSPLASH("1511765224389-37f0e77cf0eb"), title: "Competitive pay", subtitle: "Rewards tied to real outcomes", alt: "City at night" },
  { imgUrl: UNSPLASH("1519681393784-d120267933ba"), title: "Lead as we scale", subtitle: "Grow into leadership with us", alt: "Starry mountain" },
  { imgUrl: UNSPLASH("1500534314209-a25ddb2bd429"), title: "Work at the frontier", subtitle: "Voice AI that talks to real guests", alt: "Lake reflection" },
  { imgUrl: UNSPLASH("1441974231531-c6227db76b6e"), title: "Flexible by default", subtitle: "Work where you do your best", alt: "Sunlit woods" },
  { imgUrl: UNSPLASH("1476820865390-c52aeebb9891"), title: "Real world impact", subtitle: "Reinvent hospitality everywhere", alt: "Golden sunset" },
  { imgUrl: UNSPLASH("1470071459604-3b5ec3a7fe05"), title: "Move fast together", subtitle: "Ship work that reaches guests quickly", alt: "Foggy forest" },
];

export default function CareersClient() {
  const departments = useMemo(() => ["All", ...Array.from(new Set(JOBS.map((j) => j.department)))], []);
  const [dept, setDept] = useState("All");
  const [openSlug, setOpenSlug] = useState<string | null>(JOBS[0]?.slug ?? null);
  const filtered = dept === "All" ? JOBS : JOBS.filter((j) => j.department === dept);

  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Build the future of
            <br />
            hospitality and travel
          </>
        }
        lead="A growing team reinventing hospitality and travel with AI voice agents"
        meta={
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="#open-roles" icon={<ArrowRight size={16} strokeWidth={2.2} />}>
              View open roles
            </PrimaryButton>
            <PrimaryButton href={TALENT_URL} variant="secondary">
              Join talent network
            </PrimaryButton>
          </div>
        }
      />

      {/* life at Dynoz — value cards */}
      <section className="px-6 pt-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionHead eyebrow="Life at Dynoz" title="Built around ownership and real impact" />
          <div className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                className="flex flex-col"
              >
                <IconTile icon={v.icon} />
                <h3 className="mt-5 text-[19px] font-bold text-[#1a1a2e]">{v.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#6e6e78]">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* how hiring works — dashed connector with a travelling signal node */}
      <section className="px-6 pt-32">
        <div className="mx-auto max-w-[1080px]">
          <SectionHead eyebrow="How hiring works" title="From hello to offer, four steps" />

          <div className="relative mt-20">
            {/* dashed connector line between the nodes (desktop) */}
            <div
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-[27px] hidden h-[2px] sm:block"
              style={{ background: "repeating-linear-gradient(90deg, rgba(176,172,192,0.6) 0 6px, transparent 6px 13px)" }}
            />

            <div className="grid gap-10 sm:grid-cols-4">
              {HIRING.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.1 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative">
                    <span className="grid h-[54px] w-[54px] place-items-center rounded-[15px]" style={{ background: "#1a1a2e" }}>
                      <IconTile icon={s.icon} size={54} iconSize={24} color="#ffffff" />
                    </span>
                    <span
                      className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold text-white ring-[3px] ring-white"
                      style={{ background: ACCENT }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[17px] font-bold text-[#1a1a2e]">{s.title}</h3>
                  <p className="mt-2 max-w-[230px] text-[16px] leading-relaxed text-[#6e6e78]">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* open roles — filterable */}
      <section id="open-roles" className="scroll-mt-28 px-6 pt-32">
        <div className="mx-auto max-w-[1080px]">
          <SectionHead eyebrow="Open roles" title="Find where you fit" />

          {/* department filter — site button design (white ring + inner pill) */}
          <div className="mx-auto mt-12 grid max-w-[860px] grid-cols-2 gap-3 sm:grid-cols-4">
            {departments.map((d) => {
              const active = dept === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDept(d)}
                  aria-pressed={active}
                  className="w-full rounded-full p-[5px] transition-transform hover:-translate-y-[1px]"
                  style={{ background: "#ffffff", boxShadow: FILTER_RING }}
                >
                  <span
                    className="block w-full whitespace-nowrap rounded-full px-4 py-2 text-center text-[13.5px] font-semibold"
                    style={
                      active
                        ? { background: BTN_BG, color: "#ffffff", boxShadow: BTN_INNER }
                        : { background: "#ffffff", color: "#6e6e78", boxShadow: FILTER_SECONDARY }
                    }
                  >
                    {d}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mx-auto mt-10 flex max-w-[980px] flex-col gap-4">
            {filtered.map((job) => (
              <RoleAccordion
                key={job.slug}
                job={job}
                isOpen={openSlug === job.slug}
                onToggle={() => setOpenSlug((cur) => (cur === job.slug ? null : job.slug))}
              />
            ))}
          </div>
        </div>
      </section>

      {/* what we offer — fanned photo cards */}
      <section className="overflow-hidden px-6 pt-28">
        <div className="mx-auto max-w-[1120px]">
          <SectionHead eyebrow="What we offer" title="Room to own, build, and grow" />
        </div>
        <div className="mt-6">
          <SocialCards cards={PERK_CARDS} />
        </div>
      </section>

      {/* final CTA */}
      <section className="px-6 pb-28 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto flex max-w-[1080px] flex-col items-center rounded-[32px] px-8 py-16 text-center"
          style={{ background: BTN_BG, boxShadow: "0 30px 70px -34px rgba(26,26,46,0.7)" }}
        >
          <h2 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">Do not see your role?</h2>
          <p className="mt-4 max-w-[520px] text-[16px] leading-relaxed text-[rgba(255,255,255,0.72)]">
            We are always keen to meet builders who want long term ownership, join our talent network and we will reach out when the right role opens
          </p>
          <div className="mt-8">
            <PrimaryButton href={TALENT_URL} icon={<ArrowRight size={16} strokeWidth={2.2} />}>
              Join our talent network
            </PrimaryButton>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}

function MetaPill({ icon: Icon, label }: { icon: typeof MapPin; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#4a4a58]"
      style={{ background: "#f4f3f7", border: "1px solid rgba(176,172,192,0.32)" }}
    >
      <Icon size={13} strokeWidth={2} className="text-[#8b8794]" />
      {label}
    </span>
  );
}

function DetailCol({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#a29daf]">{title}</h4>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[13.5px] leading-relaxed text-[#4a4a58]">
            <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#1a1a2e]" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Accordion role row — overview visible, expands to full details laid out horizontally. */
function RoleAccordion({ job, isOpen, onToggle }: { job: Job; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      layout
      className="overflow-hidden rounded-[24px] bg-white"
      style={{ border: `1px solid ${isOpen ? "rgba(69,69,76,0.55)" : "rgba(176,172,192,0.35)"}`, boxShadow: CARD }}
    >
      <button onClick={onToggle} aria-expanded={isOpen} className="flex w-full items-center gap-4 p-6 text-left">
        {/* radio-style indicator */}
        <span
          className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors"
          style={{ borderColor: isOpen ? "#45454c" : "rgba(176,172,192,0.5)" }}
        >
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="h-3.5 w-3.5 rounded-full"
                style={{ background: ACCENT }}
              />
            )}
          </AnimatePresence>
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="text-[18px] font-bold tracking-[-0.01em] text-[#1a1a2e]">{job.title}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            <MetaPill icon={MapPin} label={job.location} />
            <MetaPill icon={Briefcase} label={job.type} />
            {job.experience && <MetaPill icon={Clock} label={job.experience} />}
          </div>
        </div>

        <span className="hidden shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a29daf] sm:block">
          {job.department}
        </span>
        <ChevronDown
          size={20}
          strokeWidth={2.2}
          className={`shrink-0 text-[#a29daf] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease: [0.32, 0.72, 0, 1] } }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.18, ease: "easeIn" } }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-7">
              <p className="max-w-3xl text-[16px] leading-relaxed text-[#4a4a58]">{job.summary}</p>

              {/* responsibilities + stack, laid out horizontally */}
              <div className="mt-6 grid gap-8 border-t border-[rgba(176,172,192,0.28)] pt-6 md:grid-cols-[1.5fr_1fr]">
                <DetailCol title="Responsibilities" items={job.responsibilities} />
                {job.stack && job.stack.length > 0 && (
                  <div>
                    <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#a29daf]">Stack</h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {job.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#4a4a58]"
                          style={{ background: "#f4f3f7", border: "1px solid rgba(176,172,192,0.32)" }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ApplyDialog jobTitle={job.title} jobSlug={job.slug} compact trailingIcon={<ArrowRight size={16} strokeWidth={2.2} />} />
                <a
                  href={`/careers/${job.slug}`}
                  className="inline-flex items-center gap-1 text-[16px] font-semibold text-[#6e6e78] transition-colors hover:text-[#1a1a2e]"
                >
                  View full role <ArrowUpRight size={15} strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
