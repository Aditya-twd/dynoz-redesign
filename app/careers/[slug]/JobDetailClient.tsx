"use client";

import { motion } from "motion/react";
import { MapPin, Briefcase, Clock, Building2, ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { ApplyDialog } from "../ApplyDialog";
import type { Job } from "../jobs";
import { DEFAULT_ABOUT } from "../jobs";

const EASE = [0.22, 1, 0.36, 1] as const;
const DIVIDER = "border-t border-[rgba(176,172,192,0.3)]";

/** A labelled fact — icon, small caption, value. */
function Fact({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={18} strokeWidth={2} className="shrink-0 text-[#1a1a2e]" />
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a29daf]">{label}</div>
        <div className="mt-0.5 text-[14.5px] font-semibold text-[#1a1a2e]">{value}</div>
      </div>
    </div>
  );
}

/** Heading + clean list (dot markers) or paragraphs — straight on the page. */
function Section({ title, items, variant = "list" }: { title: string; items?: string[]; variant?: "list" | "text" }) {
  if (!items || items.length === 0) return null;
  return (
    <div>
      <h2 className="text-[22px] font-bold tracking-[-0.01em] text-[#1a1a2e]">{title}</h2>
      {variant === "text" ? (
        <div className="mt-4 space-y-4 text-[16.5px] leading-relaxed text-[#4a4a58]">
          {items.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      ) : (
        <ul className="mt-5 space-y-4">
          {items.map((x) => (
            <li key={x} className="flex gap-3.5 text-[16px] leading-relaxed text-[#4a4a58]">
              <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#1a1a2e]" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function JobDetailClient({ job }: { job: Job }) {
  const sections: { title: string; items?: string[]; variant?: "list" | "text" }[] = [
    { title: "Why Dynoz?", items: [job.about ?? DEFAULT_ABOUT], variant: "text" as const },
    { title: "Responsibilities", items: job.responsibilities },
    ...(job.success ? [{ title: "What success looks like", items: job.success }] : []),
    { title: "Requirements", items: job.requirements },
    { title: "Benefits", items: job.perks },
  ].filter((s) => s.items && s.items.length > 0);

  return (
    <PageShell>
      <PageHero eyebrow={job.department} title={job.title} />

      <section className="px-6 pb-28 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-[1120px]"
        >
          <a
            href="/careers"
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#6e6e78] transition-colors hover:text-[#1a1a2e]"
          >
            <ArrowLeft size={15} strokeWidth={2.2} /> All roles
          </a>

          <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_300px]">
            {/* main content */}
            <div>
              <p className="text-[17px] leading-relaxed text-[#4a4a58]">{job.summary}</p>

              {sections.map((s) => (
                <div key={s.title} className={`mt-10 ${DIVIDER} pt-10`}>
                  <Section title={s.title} items={s.items} variant={s.variant} />
                </div>
              ))}

              {job.stack && job.stack.length > 0 && (
                <div className={`mt-10 ${DIVIDER} pt-10`}>
                  <h2 className="text-[22px] font-bold tracking-[-0.01em] text-[#1a1a2e]">Stack</h2>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#4a4a58]"
                        style={{ background: "#f4f3f7", border: "1px solid rgba(176,172,192,0.32)" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* sticky facts + apply rail — no card, just a divider line */}
            <aside className="lg:sticky lg:top-28 lg:self-start lg:border-l lg:border-[rgba(176,172,192,0.3)] lg:pl-12">
              <div className="flex flex-col gap-5">
                <Fact icon={MapPin} label="Location" value={job.location} />
                <Fact icon={Briefcase} label="Type" value={job.type} />
                {job.experience && <Fact icon={Clock} label="Experience" value={job.experience} />}
                <Fact icon={Building2} label="Team" value={job.department} />
              </div>
              <div className={`mt-7 ${DIVIDER} pt-7`}>
                <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[#1a1a2e]">Apply for this role</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#6e6e78]">
                  Send your resume and a short note on your first 90 days
                </p>
                <ApplyDialog
                  jobTitle={job.title}
                  jobSlug={job.slug}
                  className="mt-5 self-start"
                  trailingIcon={<ArrowRight size={16} strokeWidth={2.2} />}
                />
              </div>
            </aside>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
