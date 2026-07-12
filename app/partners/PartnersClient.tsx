"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { PrimaryButton } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/Eyebrow";

const EASE = [0.22, 1, 0.36, 1] as const;
const CARD = "0 18px 44px -24px rgba(84,78,104,0.42), 0 2px 8px -5px rgba(84,78,104,0.12)";
const BTN_RING = "8px 8px 20px rgba(176,172,192,0.62), -8px -8px 20px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
const BTN_BG = "linear-gradient(180deg, #2c2c48 0%, #1a1a2e 100%)";
const BTN_INNER = "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 5px rgba(0,0,0,0.38), 0 10px 22px -9px rgba(26,26,46,0.6)";
const FACE_BG = "linear-gradient(180deg, #4d4a6e 0%, #3a3856 100%)";
const cardStyle = { border: "1px solid rgba(176,172,192,0.35)", boxShadow: CARD } as const;

const PARTNER_EMAIL = "partner@dynoz.ai";
const PARTNER_MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${PARTNER_EMAIL}&su=Partner%20with%20Dynoz%20AI`;

type Partner = {
  name: string;
  logo?: string;
  w?: number;
  h?: number;
  description: string;
};

const partnerGroups: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  partners: Partner[];
}[] = [
  {
    id: "startup-programs",
    eyebrow: "Startup & innovation",
    title: "Startup & innovation, incubation programs",
    description:
      "These global startup programs empower Dynoz AI with cloud infrastructure, technical mentorship, product support, and go-to-market opportunities, enabling us to build innovative AI solutions for the hospitality industry.",
    partners: [
      {
        name: "NVIDIA Inception Program",
        logo: "/partner_logos/nvidia.png",
        description:
          "Dynoz AI is proud to be a member of the NVIDIA Inception Program, supporting AI startups with technical guidance, industry expertise, developer resources, and business growth opportunities.",
      },
      {
        name: "AWS Startups",
        logo: "/partner_logos/aws.png",
        description:
          "AWS Startups provides cloud infrastructure, technical enablement, and startup resources that help Dynoz AI build secure, reliable, and scalable AI services.",
      },
      {
        name: "Microsoft for Startups",
        logo: "/partner_logos/microsoft_startups.png",
        description:
          "Microsoft for Startups supports Dynoz AI with cloud technologies, developer tools, and innovation programs that accelerate product development and business growth.",
      },
      {
        name: "Google for Startups",
        logo: "/partner_logos/google_startups.png",
        description:
          "Google for Startups provides cloud benefits, technical expertise, and startup resources that help Dynoz AI innovate and scale efficiently.",
      },
      {
        name: "DTU IIF",
        logo: "/partner_logos/dtuiif.png",
        description:
          "DTU IIF provides startup incubation, mentorship, industry connections, and innovation support to help Dynoz AI accelerate product development and business growth.",
      },
    ],
  },
  {
    id: "ai-voice",
    eyebrow: "AI & voice technology",
    title: "AI & voice technology partners",
    description:
      "Our AI voice platform is powered by specialized technology partners that enable natural, multilingual, and intelligent guest interactions.",
    partners: [
      {
        name: "Sarvam AI",
        logo: "/partner_logos/sarvam.png",
        description:
          "Supports multilingual speech generation and Indian language capabilities, enabling localized guest experiences across diverse hospitality environments.",
      },
      {
        name: "Cartesia",
        logo: "/partner_logos/cartesia.png",
        description:
          "Provides advanced low-latency voice synthesis technology that delivers natural, human-like AI conversations.",
      },
      {
        name: "Soniox",
        logo: "/partner_logos/soniox.png",
        description:
          "Provides enterprise-grade speech recognition and transcription capabilities, transforming guest conversations into actionable intelligence.",
      },
    ],
  },
  {
    id: "cloud-infra",
    eyebrow: "Cloud & infrastructure",
    title: "Cloud & infrastructure partners",
    description: "Reliable infrastructure is essential for mission-critical hospitality operations.",
    partners: [
      {
        name: "Google Cloud",
        logo: "/partner_logos/google_cloud.png",
        description:
          "Provides secure cloud infrastructure, networking, compute, and managed services that power the Dynoz AI platform.",
      },
      {
        name: "Amazon Web Services",
        logo: "/partner_logos/aws.png",
        description:
          "Provides cloud computing infrastructure and storage services that support the availability, scalability, and reliability of our platform.",
      },
      {
        name: "Microsoft Azure",
        logo: "/partner_logos/azure.png",
        description:
          "Provides cloud infrastructure and selected AI capabilities supporting platform functionality and integrations.",
      },
      {
        name: "Firebase",
        logo: "/partner_logos/firebase.png",
        description:
          "Supports authentication, backend services, real-time databases, and application infrastructure across selected Dynoz AI services.",
      },
      {
        name: "Vercel",
        logo: "/partner_logos/vercel.png",
        description:
          "Provides fast, reliable hosting and deployment infrastructure for customer-facing applications and web experiences.",
      },
    ],
  },
  {
    id: "communications",
    eyebrow: "Communications",
    title: "Communications infrastructure",
    description: "",
    partners: [
      {
        name: "Plivo",
        logo: "/partner_logos/plivo.png",
        description:
          "Plivo powers secure voice communication services that enable inbound and outbound guest interactions, ensuring reliable telephony for modern hotel operations.",
      },
    ],
  },
];

const hospitalityBenefits = [
  "Deliver 24/7 AI-powered guest assistance",
  "Improve guest responsiveness",
  "Reduce operational workload",
  "Support multilingual communication",
  "Enhance guest personalization and experience",
  "Scale guest services efficiently",
];

const reasons = [
  {
    title: "Trusted technology",
    body: "We collaborate with globally recognized technology providers that prioritize security, performance, scalability, and reliability.",
  },
  {
    title: "Faster innovation",
    body: "Our partnerships enable continuous improvements in AI capabilities, voice quality, cloud infrastructure, and customer experience.",
  },
  {
    title: "Enterprise readiness",
    body: "By combining best-in-class AI, cloud, and communications technologies, Dynoz AI delivers solutions designed for enterprise hospitality operations.",
  },
  {
    title: "Global scalability",
    body: "Our technology foundation enables hotels to serve guests across multiple regions, languages, and operating environments with confidence.",
  },
];

const opportunities = [
  "Hotel Groups & Hospitality Brands",
  "Property Management System (PMS) Providers",
  "Communication & Telephony Providers",
  "AI & Voice Technology Companies",
  "Cloud Infrastructure Providers",
  "System Integrators",
  "Hospitality Consultants",
  "Referral & Channel Partners",
  "Travel & Hospitality Platforms",
];

type PmsIntegration = {
  name: string;
  logo: string;
  status: "Integrated" | "In Progress" | "Planned";
  description: string;
};

const pmsIntegrations: PmsIntegration[] = [
  {
    name: "Oracle Cloud PMS",
    logo: "/partner_logos/oraclecloud.png",
    status: "Integrated",
    description:
      "Oracle Cloud PMS integration enables Dynoz AI to securely access reservation information, guest details, and hotel operations in real time.",
  },
  {
    name: "Oracle On-Premise PMS",
    logo: "/partner_logos/oracle.png",
    status: "In Progress",
    description:
      "Integration is under development to support hotels operating Oracle's on-premise Property Management System.",
  },
  {
    name: "Cloudbeds PMS",
    logo: "/partner_logos/cloudbeds.png",
    status: "In Progress",
    description: "Cloudbeds integration will enable automated reservation management and guest service workflows.",
  },
  {
    name: "Mews PMS",
    logo: "/partner_logos/mews.png",
    status: "In Progress",
    description:
      "Mews integration is being developed to support modern cloud-based hotel operations and guest engagement.",
  },
  {
    name: "IDS Next PMS",
    logo: "/partner_logos/idsnext.png",
    status: "Planned",
    description:
      "Planned integration to extend Voice AI capabilities for hotels using IDS Next Property Management Systems.",
  },
  {
    name: "Hotelogix PMS",
    logo: "/partner_logos/hotelogix.png",
    status: "Planned",
    description:
      "Future integration will support reservation management and operational automation for Hotelogix customers.",
  },
  {
    name: "Oracle Symphony POS",
    logo: "/partner_logos/oracle.png",
    status: "Planned",
    description:
      "Planned integration with Oracle Symphony POS to support restaurant, dining, and hospitality service interactions.",
  },
  {
    name: "eZee Absolute PMS",
    logo: "/partner_logos/ezeeabsolute.png",
    status: "Planned",
    description:
      "Future integration will enable Voice AI-powered guest assistance and hotel workflow automation for eZee Absolute users.",
  },
];

const statusAccent: Record<PmsIntegration["status"], string> = {
  Integrated: "#10b981",
  "In Progress": "#f59e0b",
  Planned: "#a0a6b4",
};

function StatusPill({ status }: { status: PmsIntegration["status"] }) {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-[#4a4a58]"
      style={{ background: "#f4f3f7", border: "1px solid rgba(176,172,192,0.32)" }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: statusAccent[status] }} />
      {status}
    </span>
  );
}

function SectionShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`px-6 ${className}`}>
      <div className="mx-auto max-w-[1120px]">{children}</div>
    </section>
  );
}

// Auto-scrolling logo strip that also supports drag (mouse) and swipe (touch).
function LogoMarquee({ logos }: { logos: { name: string; logo: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });
  const pos = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      if (el && !interacting.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          pos.current += 0.4;
          if (pos.current >= half) pos.current -= half;
          el.scrollLeft = pos.current;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const wrap = (el: HTMLDivElement) => {
    const half = el.scrollWidth / 2;
    if (half <= 0) return;
    if (el.scrollLeft >= half) el.scrollLeft -= half;
    else if (el.scrollLeft < 0) el.scrollLeft += half;
  };

  function down(e: PointerEvent<HTMLDivElement>) {
    interacting.current = true;
    if (e.pointerType !== "mouse") return; // touch uses native scrolling
    const el = ref.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const el = ref.current;
    if (!el) return;
    el.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
    wrap(el);
    pos.current = el.scrollLeft;
  }
  function up(e: PointerEvent<HTMLDivElement>) {
    drag.current.active = false;
    const el = ref.current;
    if (el) {
      pos.current = el.scrollLeft;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {}
    }
  }

  const items = [...logos, ...logos];
  return (
    <div className="relative mt-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        ref={ref}
        onPointerEnter={() => (interacting.current = true)}
        onPointerLeave={(e) => {
          interacting.current = false;
          up(e);
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="flex cursor-grab select-none overflow-x-auto py-2 active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((l, i) => (
          <div
            key={`${l.name}-${i}`}
            className="mr-3 flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white px-5 md:mr-4 md:h-24 md:w-52 md:px-6"
            style={cardStyle}
          >
            <div
              className={`relative w-full ${
                l.logo === "/partner_logos/dtuiif.png"
                  ? "h-16"
                  : ["/partner_logos/ezeeabsolute.png", "/partner_logos/hotelogix.png"].includes(l.logo)
                    ? "h-14"
                    : "h-10"
              }`}
            >
              <Image src={l.logo} alt={l.name} fill sizes="176px" draggable={false} className="object-contain" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnerCard({ p }: { p: Partner }) {
  return (
    <div className="flex flex-row items-center gap-5 rounded-[24px] bg-white p-5 md:p-6" style={cardStyle}>
      <div className="relative h-10 w-24 shrink-0 md:h-16 md:w-44">
        {p.logo ? (
          <Image
            src={p.logo}
            alt={p.name}
            fill
            sizes="176px"
            className={`object-contain${p.logo === "/partner_logos/dtuiif.png" ? " scale-125" : ""}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-xs font-bold tracking-wider text-[#8b8794]">{p.name}</span>
          </div>
        )}
      </div>
      <div className="w-px self-stretch" style={{ background: "rgba(176,172,192,0.4)" }} />
      <p className="flex-1 text-[16px] leading-relaxed text-[#4a4a58]">{p.description}</p>
    </div>
  );
}

function PartnerGroup({ group }: { group: (typeof partnerGroups)[number] }) {
  return (
    <SectionShell className="pt-24">
      <Eyebrow>{group.eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-3xl text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">
        {group.title}
      </h2>
      {group.description ? (
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">{group.description}</p>
      ) : null}
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {group.partners.map((p) => (
          <PartnerCard key={p.name} p={p} />
        ))}
      </div>
    </SectionShell>
  );
}

function FeatureGrid({ items }: { items: string[] }) {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((b) => (
        <div key={b} className="flex items-center gap-3.5 rounded-2xl bg-white px-5 py-5" style={cardStyle}>
          <span className="h-6 w-1.5 shrink-0 rounded-full" style={{ background: FACE_BG }} />
          <span className="text-[16px] font-semibold tracking-[-0.01em] text-[#1a1a2e]">{b}</span>
        </div>
      ))}
    </div>
  );
}

export default function PartnersClient() {
  const seen = new Set<string>();
  const dedupe = (logo: string, name: string) => (seen.has(logo) ? null : (seen.add(logo), { name, logo }));

  const allLogos = [
    ...partnerGroups
      .flatMap((g) => g.partners)
      .flatMap((p) => (p.logo ? [dedupe(p.logo, p.name)] : []))
      .filter((x): x is { name: string; logo: string } => x !== null),
    ...pmsIntegrations
      .filter((p) => p.logo !== "/partner_logos/oraclecloud.png")
      .flatMap((p) => [dedupe(p.logo, p.name)])
      .filter((x): x is { name: string; logo: string } => x !== null),
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="Partnerships & Ecosystem"
        title="Building the future of hospitality AI, together"
        lead="We believe the future of hospitality is built on trusted technology, strategic partnerships, and continuous innovation, together with leading cloud providers, AI innovators, and voice technology companies"
        meta={
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href={PARTNER_MAILTO} icon={<ArrowUpRight size={16} strokeWidth={2.2} />}>
              Become a partner
            </PrimaryButton>
            <PrimaryButton href="#ecosystem" variant="secondary" compact>
              Explore the ecosystem
            </PrimaryButton>
          </div>
        }
      />

      {/* ecosystem / logo wall */}
      <section id="ecosystem" className="scroll-mt-24 px-6 pt-10">
        <div className="mx-auto max-w-[1120px]">
          <div className="flex flex-col items-center text-center">
            <Eyebrow>Our ecosystem</Eyebrow>
            <h2 className="mt-5 text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">
              Trusted by leading technology and innovation programs
            </h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">
              By working with trusted technology providers and global innovation programs, we continuously enhance our
              voice AI platform while maintaining the highest standards of security, privacy, reliability, and
              operational excellence.
            </p>
          </div>

          <LogoMarquee logos={allLogos} />

          <div className="mt-12 flex flex-col items-center gap-2 text-center">
            <p className="text-[22px] font-bold tracking-[-0.02em] text-[#1a1a2e] md:text-[30px]">
              15+ strategic technology &amp; innovation partners
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a29daf]">
              AI &nbsp;|&nbsp; Voice &nbsp;|&nbsp; Cloud &nbsp;|&nbsp; Communications &nbsp;|&nbsp; Hospitality
              technology
            </p>
          </div>
        </div>
      </section>

      {/* first group: startup & innovation */}
      <PartnerGroup group={partnerGroups[0]} />

      {/* PMS & POS integrations */}
      <SectionShell className="pt-24">
        <Eyebrow>PMS &amp; POS integrations</Eyebrow>
        <h2 className="mt-5 max-w-3xl text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">
          Hospitality technology integrations
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">
          Dynoz AI integrates with leading Property Management Systems (PMS) and hospitality platforms to automate guest
          interactions, streamline hotel operations, and deliver seamless Voice AI experiences.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          {pmsIntegrations.map((pms) => (
            <div
              key={pms.name}
              className="overflow-hidden rounded-[20px] bg-white"
              style={{ ...cardStyle, borderLeft: `4px solid ${statusAccent[pms.status]}` }}
            >
              <div className="flex items-center px-5 pt-4">
                <div className="relative h-8 w-24 shrink-0 md:h-9 md:w-32">
                  <Image
                    src={pms.logo}
                    alt={pms.name}
                    fill
                    sizes="128px"
                    className={`object-contain object-left${
                      pms.logo === "/partner_logos/ezeeabsolute.png"
                        ? " scale-150"
                        : ["/partner_logos/oraclecloud.png", "/partner_logos/hotelogix.png"].includes(pms.logo)
                          ? " scale-125"
                          : ""
                    }`}
                  />
                </div>
                <div className="mx-4 w-px self-stretch" style={{ background: "rgba(176,172,192,0.4)" }} />
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] font-semibold text-[#1a1a2e]">{pms.name}</p>
                </div>
                <StatusPill status={pms.status} />
              </div>
              <p className="px-5 pb-4 pt-2 text-[16px] leading-relaxed text-[#4a4a58]">{pms.description}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* remaining groups */}
      {partnerGroups.slice(1).map((group) => (
        <PartnerGroup key={group.id} group={group} />
      ))}

      {/* hospitality-focused innovation */}
      <SectionShell className="pt-24">
        <h2 className="text-[28px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[34px]">
          Hospitality-focused innovation
        </h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">
          Dynoz AI is purpose-built for the hospitality industry, our technology ecosystem enables hotels to:
        </p>
        <FeatureGrid items={hospitalityBenefits} />
      </SectionShell>

      {/* why our ecosystem matters */}
      <SectionShell className="pt-24">
        <h2 className="max-w-3xl text-[28px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[34px]">
          Why our ecosystem matters
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-[24px] bg-white p-6 md:p-7" style={cardStyle}>
              <h3 className="text-[18px] font-bold tracking-[-0.01em] text-[#1a1a2e]">{r.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-[#4a4a58]">{r.body}</p>
            </div>
          ))}
        </div>
      </SectionShell>

      {/* partnership opportunities */}
      <SectionShell className="pt-24">
        <Eyebrow>Partnership opportunities</Eyebrow>
        <h2 className="mt-5 max-w-3xl text-[26px] font-bold tracking-[-0.02em] text-[#1a1a2e] sm:text-[32px]">
          We are interested in working with
        </h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">
          We actively collaborate with organizations that share our vision of transforming hospitality through AI.
        </p>
        <FeatureGrid items={opportunities} />
      </SectionShell>

      {/* CTA */}
      <section className="px-6 pb-28 pt-24">
        <div
          className="mx-auto flex max-w-[1120px] flex-col items-center rounded-[32px] px-8 py-16 text-center"
          style={{ background: BTN_BG, boxShadow: "0 30px 70px -34px rgba(26,26,46,0.7)" }}
        >
          <h2 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">Let us build together</h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[rgba(255,255,255,0.72)]">
            The future of hospitality will be shaped by collaboration between hotels, technology providers, and AI
            innovators, whether you are interested in strategic partnerships, technology integrations, referral
            programs, or enterprise collaborations, we would love to connect
          </p>
          <div className="mt-8">
            <PrimaryButton href={PARTNER_MAILTO} icon={<Mail size={16} strokeWidth={2} />}>
              Contact our partnerships team
            </PrimaryButton>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
