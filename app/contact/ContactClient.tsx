"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import {
  Phone,
  Briefcase,
  MessageCircle,
  Mail,
  MapPin,
  Check,
  ArrowRight,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { PrimaryButton } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/Eyebrow";
import { GRAPHITE, ICON_RING, ICON_FACE } from "@/components/site/tokens";

type Topic = "support" | "partners" | "other";
type Status = "idle" | "submitting" | "success" | "error";

const EASE = [0.22, 1, 0.36, 1] as const;
const FACE_BG = GRAPHITE;

function IconTile({ icon: Icon, size = 40, iconSize = 18 }: { icon: typeof Phone; size?: number; iconSize?: number }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-[13px] p-[4px]"
      style={{ width: size, height: size, background: "#ffffff", boxShadow: ICON_RING }}
    >
      <span
        className="grid h-full w-full place-items-center rounded-[10px] text-white"
        style={{ background: FACE_BG, boxShadow: ICON_FACE }}
      >
        <Icon size={iconSize} strokeWidth={2} />
      </span>
    </span>
  );
}
const CARD = "0 18px 44px -24px rgba(84,78,104,0.42), 0 2px 8px -5px rgba(84,78,104,0.12)";
const cardStyle = { border: "1px solid rgba(176,172,192,0.35)", boxShadow: CARD } as const;

const CHANNELS: { id: Topic; icon: typeof Phone; title: string; desc: string }[] = [
  { id: "support", icon: Phone, title: "Product & Support", desc: "Talk to us or request a callback" },
  { id: "partners", icon: Briefcase, title: "Partnerships", desc: "Bring AI voice to your customers" },
  { id: "other", icon: MessageCircle, title: "Something else", desc: "General, press, or careers" },
];

const INDUSTRIES = ["Hotels", "Restaurants", "OTAs", "Airports", "Hospitals", "Other"];

const STEPS = [
  { icon: Mail, title: "We read your message", desc: "A real person picks it up, not a bot" },
  { icon: Phone, title: "A quick discovery call", desc: "We learn your setup, volume, and goals" },
  { icon: Sparkles, title: "A tailored demo", desc: "See Dynoz handle calls for your property" },
];

const inputCls = "field-neu w-full rounded-xl px-4 py-3 text-[16px]";

// starter message auto-filled into the form when a help topic is picked
const TOPIC_MESSAGE: Record<Topic, string> = {
  support: "I would like help getting Dynoz set up for our property, here is a bit about our call volume and systems, ",
  partners: "We would like to explore bringing Dynoz to our customers, here is a bit about us, ",
  other: "I wanted to reach out about, ",
};

const EMPTY_FORM = { name: "", email: "", company: "", industry: "", phone: "", message: TOPIC_MESSAGE.support };

export default function ContactClient() {
  const [topic, setTopic] = useState<Topic>("support");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const hpRef = useRef<HTMLInputElement>(null);

  const upd =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  // per-field check badges
  const filled = {
    name: !!form.name.trim(),
    email: !!form.email.trim(),
    company: !!form.company.trim(),
    phone: !!form.phone.trim(),
    industry: !!form.industry,
    message: !!form.message.trim(),
  };

  // picking a help topic auto-fills the message, unless the user has typed their own
  function selectTopic(id: Topic) {
    setTopic(id);
    setForm((f) => {
      const isAuto = f.message.trim() === "" || (Object.values(TOPIC_MESSAGE) as string[]).includes(f.message);
      return isAuto ? { ...f, message: TOPIC_MESSAGE[id] } : f;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const payload = { ...form, topic, website: hpRef.current?.value || "" };
    try {
      // always let the waveform play for a moment, even if the request is instant
      const [res] = await Promise.all([
        fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        new Promise<void>((r) => setTimeout(r, 900)),
      ]);
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error || "Request failed");
      setStatus("success");
      setForm({ ...EMPTY_FORM });
      setTopic("support");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Talk to us, we move fast"
        lead="Get support, request a demo, or explore a partnership, whatever you run in hospitality or travel, we would love to hear from you"
      />

      {/* console — topic picker + form */}
      <section className="px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto grid max-w-[1080px] grid-cols-1 gap-6 lg:grid-cols-[0.82fr_1.18fr]"
        >
          {/* left — pick a topic + direct lines */}
          <div className="flex flex-col rounded-[26px] bg-white p-6 sm:p-7" style={cardStyle}>
            <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a29daf]">How can we help?</div>
            <div className="mt-4 flex flex-col gap-2.5">
              {CHANNELS.map((c) => {
                const active = topic === c.id;
                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    onClick={() => selectTopic(c.id)}
                    aria-pressed={active}
                    whileHover={
                      active
                        ? { y: -1 }
                        : { y: -2, boxShadow: "inset 0 0 0 1px rgba(176,172,192,0.55), 0 12px 24px -14px rgba(84,78,104,0.4)" }
                    }
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 400, damping: 26 }}
                    className="flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left"
                    style={{
                      background: "#ffffff",
                      boxShadow: active
                        ? "inset 0 0 0 1.5px #1a1a2e, 0 16px 32px -18px rgba(26,26,46,0.4)"
                        : "inset 0 0 0 1px #ececf0",
                    }}
                  >
                    <IconTile icon={c.icon} size={42} iconSize={18} />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[16px] font-semibold ${active ? "text-[#1a1a2e]" : "text-[#4a4a58]"}`}>{c.title}</span>
                      <span className="mt-0.5 block text-[12.5px] leading-snug text-[#8b8794]">{c.desc}</span>
                    </span>
                    <motion.span
                      initial={false}
                      animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-full"
                      style={{ background: "#1a1a2e" }}
                    >
                      <Check size={12} strokeWidth={3} className="text-white" />
                    </motion.span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* right — the message form */}
          <div className="flex flex-col gap-5">
            <div className="rounded-[26px] bg-white p-6 sm:p-9" style={cardStyle}>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[26px]">Send us a message</h2>
              <p className="mt-2 text-[16px] text-[#6e6e78]">Share a few details and we will reply within a day</p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" htmlFor="name" filled={filled.name}>
                  <input id="name" name="name" required autoComplete="name" placeholder="Jane Cooper" value={form.name} onChange={upd("name")} className={`${inputCls}${filled.name ? " field-filled" : ""}`} />
                </Field>
                <Field label="Work email" htmlFor="email" filled={filled.email}>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" value={form.email} onChange={upd("email")} className={`${inputCls}${filled.email ? " field-filled" : ""}`} />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" htmlFor="company" optional filled={filled.company}>
                  <input id="company" name="company" autoComplete="organization" placeholder="Grand Riviera Hotels" value={form.company} onChange={upd("company")} className={`${inputCls}${filled.company ? " field-filled" : ""}`} />
                </Field>
                <Field label="Phone" htmlFor="phone" optional filled={filled.phone}>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+91 98000 00000" value={form.phone} onChange={upd("phone")} className={`${inputCls}${filled.phone ? " field-filled" : ""}`} />
                </Field>
              </div>

              <Field label="Industry" htmlFor="industry" filled={filled.industry}>
                <select id="industry" name="industry" value={form.industry} onChange={upd("industry")} className={`${inputCls} appearance-none pr-11${filled.industry ? " field-filled" : ""}`}>
                  <option value="" disabled>Select your industry</option>
                  {INDUSTRIES.map((x) => (
                    <option key={x} value={x}>{x}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8b8794]" />
              </Field>

              <Field label="Message" htmlFor="message" filled={filled.message}>
                <textarea id="message" name="message" rows={5} required placeholder="Tell us about your call volume, systems, and what you want to automate" value={form.message} onChange={upd("message")} className={`${inputCls} resize-y${filled.message ? " field-filled" : ""}`} />
              </Field>

              <input ref={hpRef} type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <PrimaryButton type="submit" loading={status === "submitting"} trailingIcon={<ArrowRight size={16} strokeWidth={2.2} />}>
                  Send message
                </PrimaryButton>
                {status === "success" && <p className="text-[16px] font-medium text-emerald-600">Thanks, we have received your message</p>}
                {status === "error" && <p className="text-[16px] font-medium text-rose-600">{errorMsg || "Please try again"}</p>}
              </div>
              </form>
            </div>
          </div>
        </motion.div>
      </section>

      {/* what happens next */}
      <section className="px-6 pt-28">
        <div className="mx-auto max-w-[1000px]">
          <div className="flex flex-col items-center text-center">
            <Eyebrow>The process</Eyebrow>
            <h2 className="mt-5 text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">From hello to a live demo</h2>
            <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-[#6e6e78]">
              Three simple steps, no pressure and no long sales cycle
            </p>
          </div>

          <div className="relative mt-14">
            {/* dashed connector between the nodes (desktop) */}
            <div
              aria-hidden
              className="absolute left-[16.6%] right-[16.6%] top-[26px] hidden h-[2px] sm:block"
              style={{ background: "repeating-linear-gradient(90deg, rgba(176,172,192,0.6) 0 6px, transparent 6px 13px)" }}
            />
            <div className="grid gap-10 sm:grid-cols-3">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.1 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative">
                    <IconTile icon={s.icon} size={54} iconSize={22} />
                    <span
                      className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold text-white ring-[3px] ring-white"
                      style={{ background: FACE_BG }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[17px] font-bold text-[#1a1a2e]">{s.title}</h3>
                  <p className="mt-2 max-w-[250px] text-[16px] leading-relaxed text-[#6e6e78]">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* office + big map */}
      <section className="px-6 pb-28 pt-24">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[30px]">Visit or reach us</h2>
          <p className="mt-2 max-w-[560px] text-[16px] leading-relaxed text-[#6e6e78]">
            Our team works out of Faridabad, and Dynoz answers your calls around the clock, every day of the year
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            {/* details */}
            <div className="flex flex-col rounded-[26px] bg-white p-7" style={cardStyle}>
              <OfficeRow icon={MapPin} label="Head office">
                <span className="text-[#4a4a58]">1150/T5, RPS 12<sup>th</sup> Avenue, Faridabad, Haryana, India 121003</span>
              </OfficeRow>
              <div className="my-5 h-px" style={{ background: "rgba(176,172,192,0.3)" }} />
              <OfficeRow icon={Mail} label="Email">
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@dynoz.ai" target="_blank" rel="noopener noreferrer" className="text-[#1a1a2e] hover:opacity-70">
                  contact@dynoz.ai
                </a>
              </OfficeRow>
              <div className="my-5 h-px" style={{ background: "rgba(176,172,192,0.3)" }} />
              <OfficeRow icon={Phone} label="Phone">
                <a href="tel:+919821505063" className="text-[#1a1a2e] hover:opacity-70">+91&nbsp;9821505063</a>
              </OfficeRow>

              <PrimaryButton
                href="https://maps.google.com?q=28.4720663,77.3054758"
                compact
                className="mt-7 self-start"
                trailingIcon={<ArrowRight size={16} strokeWidth={2.2} />}
              >
                Get directions
              </PrimaryButton>
            </div>

            {/* big map */}
            <div className="overflow-hidden rounded-[26px] bg-white p-2" style={cardStyle}>
              <iframe
                title="Dynoz Head Office on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.248357458906!2d77.30547580000001!3d28.4720663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce73f690e51d3%3A0xaab05dc5cac0072a!2sRPS%2012th%20Avenue!5e0!3m2!1sen!2sin!4v1777313909814!5m2!1sen!2sin"
                className="h-[340px] w-full rounded-[20px] md:h-[520px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function DirectLine({ icon: Icon, href, label }: { icon: typeof Phone; href: string; label: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-3 text-[16px] text-[#1a1a2e] hover:opacity-70">
      <IconTile icon={Icon} size={38} iconSize={16} />
      <span className="font-medium">{label}</span>
    </a>
  );
}

function OfficeRow({ icon: Icon, label, children }: { icon: typeof Phone; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <IconTile icon={Icon} size={38} iconSize={16} />
      <div className="min-w-0">
        <div className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#a29daf]">{label}</div>
        <div className="mt-0.5 text-[16px] leading-snug">{children}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  optional,
  filled,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  filled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1a1a2e]">
        {label}
        {optional && <span className="text-[12px] font-normal text-[#a29daf]">optional</span>}
      </label>
      <div className="relative">
        {children}
        {filled && (
          <span
            className="pointer-events-none absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full text-white ring-2 ring-white"
            style={{ background: FACE_BG }}
          >
            <Check size={11} strokeWidth={3} />
          </span>
        )}
      </div>
    </div>
  );
}
