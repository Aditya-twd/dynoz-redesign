"use client";

import { useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  Database,
  FileText,
  Lock,
  type LucideIcon,
  Mail,
  Phone,
  Search,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { PrimaryButton } from "@/components/ui/button";

const CARD = "0 18px 44px -24px rgba(84,78,104,0.42), 0 2px 8px -5px rgba(84,78,104,0.12)";
const BTN_RING = "8px 8px 20px rgba(176,172,192,0.62), -8px -8px 20px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
const BTN_BG = "linear-gradient(180deg, #2c2c48 0%, #1a1a2e 100%)";
const BTN_INNER = "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 5px rgba(0,0,0,0.38), 0 10px 22px -9px rgba(26,26,46,0.6)";
const FACE_BG = "linear-gradient(180deg, #4d4a6e 0%, #3a3856 100%)";
const ICON_RING = "3px 3px 8px rgba(176,172,192,0.5), -3px -3px 8px rgba(255,255,255,0.95), inset 0 1px 1px rgba(255,255,255,0.9)";
const ICON_FACE = "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 4px rgba(0,0,0,0.38), 0 4px 10px -4px rgba(26,26,46,0.55)";
const cardStyle = { border: "1px solid rgba(176,172,192,0.35)", boxShadow: CARD } as const;

const SECURITY_EMAIL = "security@dynoz.ai";
const SECURITY_MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${SECURITY_EMAIL}`;

/* ---------------------------------- Data ---------------------------------- */

type Status = "In Progress" | "Planned" | "Aligned" | "Available";

const compliance: { code: string; name: string; logo: string; description: string; status: Status }[] = [
  {
    code: "India DPDP Act",
    name: "India DPDP Act",
    logo: "/compliance_logos/dpdp.png",
    description:
      "Privacy practices designed around consent, purpose limitation, lawful processing, and protection of personal data in accordance with India's Digital Personal Data Protection Act.",
    status: "In Progress",
  },
  {
    code: "VAPT",
    name: "Vulnerability Assessment & Penetration Testing",
    logo: "/compliance_logos/vapt.png",
    description:
      "Security testing program intended to identify, assess, and remediate vulnerabilities across applications, infrastructure, and operational systems.",
    status: "In Progress",
  },
  {
    code: "SOC 2 Type I",
    name: "SOC 2 Type I",
    logo: "/compliance_logos/soc.png",
    description:
      "Assessment of the design and implementation of security, availability, and confidentiality controls at a specific point in time.",
    status: "Planned",
  },
  {
    code: "SOC 2 Type II",
    name: "SOC 2 Type II",
    logo: "/compliance_logos/soc.png",
    description: "Assessment of the operating effectiveness of security controls over a defined audit period.",
    status: "Planned",
  },
  {
    code: "ISO 27001",
    name: "ISO 27001:2022",
    logo: "/compliance_logos/iso.png",
    description:
      "Information Security Management System framework focused on risk management, security governance, and protection of information assets.",
    status: "Planned",
  },
  {
    code: "ISO 42001",
    name: "ISO 42001",
    logo: "/compliance_logos/iso.png",
    description:
      "Artificial Intelligence Management System standard focused on responsible AI governance, risk management, transparency, and oversight.",
    status: "Planned",
  },
];

type ControlCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  controls: { name: string; description: string }[];
};

const controlCategories: ControlCategory[] = [
  {
    id: "infrastructure-security",
    title: "Infrastructure security",
    icon: Server,
    controls: [
      { name: "Unique Account Authentication Enforced", description: "Authorized users are required to authenticate using unique credentials to access systems and applications." },
      { name: "Role-Based Access Controls Implemented", description: "Access to systems and information is granted according to business responsibilities and least-privilege principles." },
      { name: "Multi-Factor Authentication Enforced", description: "Administrative and production access is protected through multi-factor authentication where applicable." },
      { name: "Production Access Restricted", description: "Only authorized personnel are permitted to access production environments and customer systems." },
      { name: "Access Reviews Performed Periodically", description: "User access permissions are periodically reviewed to ensure access remains appropriate for business responsibilities." },
      { name: "Cloud Infrastructure Hosted on Approved Providers", description: "Production services are hosted on trusted cloud infrastructure providers with established security practices." },
      { name: "Encrypted Communications Utilized", description: "Information transmitted across public networks is protected using industry-standard encryption protocols." },
      { name: "Secure API Authentication Implemented", description: "API access is protected through authentication and authorization mechanisms." },
    ],
  },
  {
    id: "product-security",
    title: "Product security",
    icon: Lock,
    controls: [
      { name: "Data Encryption Utilized", description: "Sensitive information is protected during transmission and storage using appropriate encryption mechanisms." },
      { name: "Vulnerability Management Procedures Established", description: "Software components, infrastructure, and dependencies are regularly reviewed to address known vulnerabilities." },
      { name: "Security Monitoring Procedures Established", description: "Systems and operational activities are monitored to detect suspicious activity and support service reliability." },
      { name: "Logging and Audit Trails Maintained", description: "Operational logs are maintained to support troubleshooting, investigations, and service quality." },
      { name: "Incident Response Procedures Established", description: "Security events are managed through defined processes intended to investigate, contain, and mitigate incidents." },
      { name: "Change Management Procedures Implemented", description: "System changes are reviewed and tested before deployment to production environments whenever practical." },
      { name: "Secrets and Credentials Protected", description: "Sensitive credentials, API keys, and authentication secrets are managed using secure storage and access controls." },
      { name: "Secure Software Development Practices Followed", description: "Security considerations are incorporated throughout the software development lifecycle." },
    ],
  },
  {
    id: "organizational-security",
    title: "Organizational security",
    icon: Users,
    controls: [
      { name: "Employee Confidentiality Obligations Enforced", description: "Employees and authorized personnel are expected to protect confidential and sensitive information." },
      { name: "Security Awareness Practices Established", description: "Personnel receive guidance regarding security responsibilities and appropriate handling of information." },
      { name: "Vendor Risk Management Process Implemented", description: "Third-party providers are evaluated before engagement and managed according to operational requirements." },
      { name: "Vendor Security Reviews Conducted", description: "Third-party providers are periodically reviewed to evaluate their security, privacy, and operational suitability." },
      { name: "Security Responsibilities Defined", description: "Security ownership and accountability are assigned to appropriate personnel within the organization." },
      { name: "Security Contact Channel Available", description: "Customers and users may report security concerns or vulnerabilities through designated communication channels." },
    ],
  },
  {
    id: "data-privacy",
    title: "Data & privacy",
    icon: Database,
    controls: [
      { name: "DPDP-Aligned Privacy Practices Implemented", description: "Privacy practices are designed to align with applicable laws and recognized privacy principles." },
      { name: "Data Retention Procedures Established", description: "Information is retained only for approved business, contractual, and legal purposes." },
      { name: "Customer Data Access Controls Enforced", description: "Access to customer information is restricted to authorized personnel and systems." },
      { name: "Data Minimization Practices Applied", description: "Dynoz AI seeks to collect and process only the information necessary to provide services." },
      { name: "Data Sharing Limited to Authorized Providers", description: "Customer information is shared only with service providers required to deliver the requested services." },
      { name: "Data Deletion Requests Supported", description: "Requests to delete customer information are handled according to applicable laws and internal policies." },
      { name: "Privacy Contact Available", description: "Customers may contact Dynoz AI regarding privacy, data protection, or data handling questions." },
    ],
  },
  {
    id: "ai-governance",
    title: "AI governance",
    icon: Bot,
    controls: [
      { name: "Human Escalation Available", description: "Escalation paths exist for situations requiring additional review or human involvement." },
      { name: "AI-Assisted Decision Support Only", description: "AI systems are intended to assist operations and are not designed to replace human judgment." },
      { name: "AI Limitations Documented", description: "Known limitations and risks associated with AI-generated outputs are communicated transparently." },
      { name: "AI Transparency Information Published", description: "Customers are provided with information regarding the operation and intended use of AI-powered capabilities." },
      { name: "Human Review Available for Critical Scenarios", description: "Additional human review and validation may be performed for sensitive or business-critical situations where appropriate." },
      { name: "Responsible AI Practices Followed", description: "Dynoz AI seeks to design and operate AI systems in a manner that promotes reliability, transparency, and security." },
      { name: "Customer Data Not Used to Train Models for Other Customers", description: "Customer information is not intentionally used to train models for unrelated customers without appropriate authorization." },
    ],
  },
  {
    id: "voice-ai-controls",
    title: "Voice AI controls",
    icon: Phone,
    controls: [
      { name: "Call Recordings Processed Securely", description: "Voice recordings are protected using appropriate security and access controls." },
      { name: "Voice Transcripts Protected", description: "Speech transcripts are safeguarded against unauthorized access." },
      { name: "Voice Data Encryption Maintained", description: "Voice recordings and transcripts are protected during transmission and storage using appropriate security measures." },
      { name: "Voice Data Retention Controls Implemented", description: "Voice data is retained only for operational, legal, or customer requirements." },
      { name: "Guest Interactions Logged", description: "Operational logs support troubleshooting, service quality, and auditability." },
      { name: "STT, TTS, and AI Vendors Reviewed", description: "Speech-processing and AI providers are evaluated prior to deployment based on operational, security, and privacy considerations." },
      { name: "Hotel Data Access Restricted", description: "Access to hotel operational information is restricted to authorized systems and personnel." },
      { name: "Voice Processing Transparency Provided", description: "Customers are provided information regarding how recordings, transcripts, and AI-generated responses are processed." },
    ],
  },
  {
    id: "availability-resilience",
    title: "Availability & resilience",
    icon: Activity,
    controls: [
      { name: "Backup and Recovery Procedures Maintained", description: "Backup and recovery measures are maintained to support service continuity and minimize disruption." },
      { name: "Business Continuity Measures Implemented", description: "Reasonable measures are maintained to support the continued availability of services." },
      { name: "Cloud Redundancy Utilized", description: "Dynoz AI leverages the resiliency capabilities of underlying cloud infrastructure providers where appropriate." },
    ],
  },
];

const subprocessors: { vendor: string; logo: string; service: string; location: string; description: string }[] = [
  { vendor: "Google Cloud", logo: "/tech_logos/google_cloud.png", service: "Cloud infrastructure and hosting", location: "Global", description: "Google Cloud provides scalable cloud computing services, including hosting, storage, networking, and infrastructure services supporting the Dynoz AI platform." },
  { vendor: "Amazon Web Services", logo: "/tech_logos/aws.jpeg", service: "Cloud infrastructure and storage", location: "Global", description: "AWS provides cloud computing infrastructure and storage services used to support the availability, scalability, and reliability of our platform." },
  { vendor: "Microsoft Azure", logo: "/tech_logos/azure.png", service: "Cloud infrastructure and AI services", location: "Global", description: "Microsoft Azure provides cloud infrastructure and selected AI capabilities supporting platform functionality and integrations." },
  { vendor: "Plivo", logo: "/tech_logos/plivo.jpeg", service: "Telephony services", location: "Global", description: "Plivo is a cloud communications platform used to support inbound and outbound voice interactions and telephony services." },
  { vendor: "Cartesia", logo: "/tech_logos/cartesia.png", service: "Text-to-Speech (TTS)", location: "San Francisco, CA, USA", description: "Cartesia provides AI voice generation and speech synthesis capabilities used to power natural voice interactions." },
  { vendor: "Soniox", logo: "/tech_logos/soniox.jpeg", service: "Speech-to-Text (STT) and Text-to-Speech (TTS)", location: "United States", description: "Soniox provides speech recognition, transcription, and voice processing capabilities used for conversational experiences." },
  { vendor: "Sarvam AI", logo: "/tech_logos/sarvam.jpeg", service: "Text-to-Speech (TTS)", location: "Bengaluru, Karnataka, India", description: "Sarvam AI provides multilingual voice synthesis capabilities with support for Indian languages." },
  { vendor: "Firebase", logo: "/tech_logos/firebase.png", service: "Application infrastructure", location: "Global", description: "Firebase provides backend services and infrastructure supporting selected platform functionality." },
  { vendor: "Vercel", logo: "/tech_logos/vercel.png", service: "Web application hosting and deployment", location: "San Francisco, CA, USA", description: "Vercel provides hosting and deployment infrastructure for customer-facing web applications and services." },
];

const principles: { num: string; title: string; lead: string; body: string }[] = [
  { num: "01", title: "Security by design", lead: "Secure by default.", body: "Security is incorporated into the design of our platform from the beginning. Access controls, encrypted communications, authentication requirements, and infrastructure safeguards are considered throughout the product lifecycle." },
  { num: "02", title: "User data protection", lead: "User information belongs to our customers.", body: "Dynoz AI processes only the information necessary to support hotel operations. Customer data is protected through access restrictions, approved subprocessors, encryption, and operational safeguards." },
  { num: "03", title: "Transparency", lead: "Honest about where we are.", body: "We openly communicate our security practices, subprocessors, privacy commitments, compliance roadmap, and AI limitations. We do not claim controls or certifications we have not achieved." },
  { num: "04", title: "Privacy first", lead: "Data minimization by design.", body: "Dynoz AI seeks to collect and process only the information necessary to provide requested services. We support data retention controls, deletion requests, and privacy-focused operational practices." },
];

const faqs: { q: string; a: string }[] = [
  { q: "Where is customer data stored and processed?", a: "Dynoz AI utilizes approved cloud infrastructure and technology providers to store and process customer data. Data processing locations may vary depending on deployment architecture, service configuration, and the third-party providers required to deliver our services. Customers with specific data residency requirements may contact Dynoz AI to discuss available deployment options." },
  { q: "Is customer data used to train AI models?", a: "Dynoz AI does not use customer data, call recordings, transcripts, or hotel information to train proprietary AI models for other customers without appropriate authorization, contractual permission, or customer consent where required." },
  { q: "Does customer data ever leave the region in which it was collected?", a: "Certain Dynoz AI services may rely on approved third-party infrastructure, telephony, speech processing, or AI service providers that operate across multiple geographic regions. Where cross-border processing is necessary, Dynoz AI implements appropriate technical, organizational, and contractual safeguards designed to protect customer information." },
  { q: "Who can access customer data within Dynoz AI?", a: "Access to customer information is restricted to authorized personnel with a legitimate business need and is governed through authentication controls, role-based permissions, and operational access restrictions." },
  { q: "How long does Dynoz AI retain customer data, and can it be deleted?", a: "Data retention periods may vary based on customer requirements, contractual obligations, and legal considerations. Dynoz AI supports applicable data deletion requests in accordance with its retention and privacy practices." },
  { q: "What happens if there is a security incident?", a: "Dynoz AI maintains incident response procedures designed to identify, investigate, contain, and remediate security events. Customers may be notified in accordance with applicable legal, regulatory, and contractual obligations where required." },
];

const resourceGroups = ["Privacy Documents", "Security & Compliance"] as const;

type Resource = {
  group: (typeof resourceGroups)[number];
  title: string;
  description: string;
  status: Status;
  action: "View" | "Request access";
  href: string;
};

const resources: Resource[] = [
  { group: "Privacy Documents", title: "Privacy Policy", description: "Learn how Dynoz AI collects, uses, protects, and manages customer and guest information.", status: "Available", action: "View", href: "/privacy" },
  { group: "Privacy Documents", title: "Terms of Use", description: "Review the terms governing access to and use of Dynoz AI services.", status: "Available", action: "View", href: "/terms" },
  { group: "Privacy Documents", title: "Disclaimer", description: "Understand important information regarding AI-generated outputs, service limitations, and user responsibilities.", status: "Available", action: "View", href: "/disclaimer" },
  { group: "Security & Compliance", title: "Vulnerability Assessment & Penetration Testing (VAPT)", description: "Dynoz AI is actively developing its security assurance program, including vulnerability assessments and penetration testing activities designed to identify and remediate security risks.", status: "In Progress", action: "Request access", href: `mailto:${SECURITY_EMAIL}?subject=VAPT%20information%20request` },
];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "compliance", label: "Compliance" },
  { id: "controls", label: "Controls" },
  { id: "subprocessors", label: "Subprocessors" },
  { id: "resources", label: "Resources" },
];

/* ------------------------------- Components ------------------------------- */

/** Pastel aurora + frosted slats — the same wash used behind the home tagline. Size via className. */
function Aurora({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden ${className}`}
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
          filter: "blur(42px)",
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

function StatusBadge({ status }: { status: Status }) {
  const styles: Record<Status, { bg: string; color: string; border: string }> = {
    "In Progress": { bg: "#1a1a2e", color: "#ffffff", border: "transparent" },
    Planned: { bg: "#f4f3f7", color: "#6e6e78", border: "rgba(176,172,192,0.4)" },
    Aligned: { bg: "#ecfdf5", color: "#047857", border: "rgba(4,120,87,0.2)" },
    Available: { bg: "#ecfdf5", color: "#047857", border: "rgba(4,120,87,0.2)" },
  };
  const s = styles[status];
  return (
    <span
      className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {status}
    </span>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div id={id} className="scroll-mt-40">
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a29daf]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-[24px] font-bold tracking-[-0.02em] text-[#1a1a2e] md:text-[30px]">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-[16px] leading-7 text-[#6e6e78]">{description}</p> : null}
    </div>
  );
}

export default function TrustCenterClient() {
  const [query, setQuery] = useState("");
  const [openControls, setOpenControls] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [active, setActive] = useState("overview");
  const [navOpen, setNavOpen] = useState(false);

  const q = query.trim().toLowerCase();

  const filteredControls = useMemo(() => {
    if (!q) return controlCategories;
    return controlCategories
      .map((cat) => ({
        ...cat,
        controls: cat.controls.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q),
        ),
      }))
      .filter((cat) => cat.controls.length > 0);
  }, [q]);

  const filteredSubprocessors = useMemo(() => {
    if (!q) return subprocessors;
    return subprocessors.filter(
      (s) => s.vendor.toLowerCase().includes(q) || s.service.toLowerCase().includes(q) || s.location.toLowerCase().includes(q),
    );
  }, [q]);

  const filteredCompliance = useMemo(() => {
    if (!q) return compliance;
    return compliance.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q),
    );
  }, [q]);

  const filteredFaqs = useMemo(() => {
    if (!q) return faqs;
    return faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [q]);

  const filteredResources = useMemo(() => {
    if (!q) return resources;
    return resources.filter((r) => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q));
  }, [q]);

  const searching = q.length > 0;
  const controlsCount = filteredControls.reduce((n, c) => n + c.controls.length, 0);
  const totalResults =
    controlsCount + filteredCompliance.length + filteredSubprocessors.length + filteredFaqs.length + filteredResources.length;

  const showPrinciples = !searching && active === "overview";
  const showCompliance = searching ? filteredCompliance.length > 0 : active === "compliance";
  const showControls = searching ? controlsCount > 0 : active === "controls";
  const showSubprocessors = searching ? filteredSubprocessors.length > 0 : active === "subprocessors";
  const showFaq = searching ? filteredFaqs.length > 0 : active === "overview";
  const showResources = searching ? filteredResources.length > 0 : active === "resources";

  function goTo(id: string) {
    setQuery("");
    setActive(id);
  }

  return (
    <PageShell>
      {/* hero */}
      <section id="trust-top" className="px-6 pt-32 sm:pt-36">
        <motion.div
          className="mx-auto max-w-[1120px]"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative inline-block">
            <Aurora className="h-[240%] w-[150%] max-w-[720px]" />
            <h1
              className="relative z-10 text-[#1a1a2e]"
              style={{ fontWeight: 700, fontSize: "clamp(2.1rem, 5vw, 3.4rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}
            >
              Trust center
            </h1>
          </div>
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#6e6e78]">
            Security, compliance and data practices behind Dynoz AI&rsquo;s voice platform.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px]">
            <a href="/privacy" className="inline-flex items-center gap-1.5 font-medium text-[#1a1a2e] underline underline-offset-2 transition hover:text-[#6e6e78]">
              <Lock className="h-4 w-4" /> Privacy Policy
            </a>
            <a href={SECURITY_MAILTO} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-[#1a1a2e] transition hover:text-[#6e6e78]">
              <Mail className="h-4 w-4" /> {SECURITY_EMAIL}
            </a>
          </div>

          {/* search */}
          <div className="mt-6 max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b8794]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search controls, policies or vendors"
                aria-label="Search controls, policies or vendors"
                className="field-neu w-full rounded-xl py-3 pl-11 pr-4 text-[16px]"
              />
            </div>
            {searching ? (
              <p className="mt-2 text-[16px] text-[#8b8794]" aria-live="polite">
                {totalResults === 0
                  ? `No results for “${query}”`
                  : `${totalResults} result${totalResults === 1 ? "" : "s"} for “${query}”`}
              </p>
            ) : null}
          </div>
        </motion.div>
      </section>

      {/* body */}
      <section className="px-6 pb-24 pt-12 md:pt-16">
        <div className="mx-auto grid max-w-[1120px] gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          {/* sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#a29daf]">Sections</p>

            {/* mobile dropdown */}
            <div className="relative lg:hidden">
              <button
                type="button"
                onClick={() => setNavOpen((o) => !o)}
                aria-expanded={navOpen}
                className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-[16px] font-medium text-[#1a1a2e]"
                style={cardStyle}
              >
                <span>{tabs.find((t) => t.id === active)?.label ?? "Sections"}</span>
                <ChevronDown className={`h-4 w-4 text-[#8b8794] transition-transform duration-200 ${navOpen ? "rotate-180" : ""}`} />
              </button>
              {navOpen && (
                <div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl bg-white" style={cardStyle}>
                  {tabs.map((t) => {
                    const isActive = !searching && active === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          goTo(t.id);
                          setNavOpen(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-[16px] font-medium transition-colors ${
                          isActive ? "bg-[#1a1a2e] text-white" : "text-[#4a4a58] hover:bg-[#f4f3f7]"
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* desktop vertical nav */}
            <nav className="hidden lg:flex lg:flex-col lg:gap-1.5">
              {tabs.map((t) => {
                const isActive = !searching && active === t.id;
                return isActive ? (
                  <div key={t.id} className="rounded-full p-[4px]" style={{ background: "#ffffff", boxShadow: BTN_RING }}>
                    <button
                      type="button"
                      onClick={() => goTo(t.id)}
                      aria-current="page"
                      className="w-full whitespace-nowrap rounded-full px-4 py-2 text-left text-[16px] font-semibold text-white"
                      style={{ background: BTN_BG, boxShadow: BTN_INNER }}
                    >
                      {t.label}
                    </button>
                  </div>
                ) : (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => goTo(t.id)}
                    className="whitespace-nowrap rounded-full px-4 py-2 text-left text-[16px] font-medium text-[#6e6e78] transition-colors hover:bg-[#f4f3f7] hover:text-[#1a1a2e]"
                  >
                    {t.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* content */}
          <div className="min-w-0 space-y-14">
            {searching && totalResults === 0 ? (
              <p className="rounded-2xl border border-dashed border-[rgba(176,172,192,0.5)] p-8 text-center text-[16px] text-[#8b8794]">
                No results for &ldquo;{query}&rdquo;.
              </p>
            ) : null}

            {/* principles */}
            <section className={showPrinciples ? undefined : "hidden"}>
              <SectionHeading
                id="approach"
                eyebrow="Our approach"
                title="How Dynoz AI approaches security & trust"
                description="The principles that guide how we build, operate, and communicate about security across our platform."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {principles.map((p) => (
                  <div key={p.num} className="rounded-[24px] bg-white p-6" style={cardStyle}>
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] text-[13px] font-bold tabular-nums text-white"
                        style={{ background: FACE_BG, boxShadow: ICON_FACE }}
                      >
                        {p.num}
                      </span>
                      <h3 className="text-[18px] font-bold tracking-[-0.01em] text-[#1a1a2e]">{p.title}</h3>
                    </div>
                    <p className="mt-4 text-[16px] font-medium text-[#6e6e78]">{p.lead}</p>
                    <div className="my-4 h-px" style={{ background: "rgba(176,172,192,0.3)" }} />
                    <p className="text-[16px] leading-6 text-[#4a4a58]">{p.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* compliance */}
            <section className={showCompliance ? undefined : "hidden"}>
              <SectionHeading
                id="compliance"
                eyebrow="Compliance"
                title="Compliance status"
                description="Our compliance roadmap. We publish only what we are actively pursuing, and never claim certifications we have not achieved."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {filteredCompliance.map((c) => (
                  <div key={c.code} className="flex flex-col rounded-[24px] bg-white p-5" style={cardStyle}>
                    <div className="flex items-center gap-3">
                      <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-[12px] bg-white" style={{ boxShadow: ICON_RING }}>
                        <Image src={c.logo} alt={`${c.code} logo`} fill sizes="44px" className="object-contain p-1.5" />
                      </span>
                      <h3 className="min-w-0 flex-1 text-[16px] font-semibold text-[#1a1a2e]">{c.code}</h3>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="mt-4 text-[16px] leading-6 text-[#4a4a58]">{c.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* controls */}
            <section className={showControls ? undefined : "hidden"}>
              <SectionHeading
                id="controls"
                eyebrow="Controls"
                title="Security controls"
                description="The technical and organizational controls that protect customer data across our platform. Expand a category to view its controls."
              />
              {filteredControls.length === 0 ? (
                <p className="mt-8 rounded-2xl border border-dashed border-[rgba(176,172,192,0.5)] p-8 text-center text-[16px] text-[#8b8794]">
                  No controls match &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <div className="mt-8 space-y-3">
                  {filteredControls.map((cat) => {
                    const isOpen = q ? true : !!openControls[cat.id];
                    const CatIcon = cat.icon;
                    return (
                      <div key={cat.id} className="overflow-hidden rounded-[20px] bg-white" style={cardStyle}>
                        <button
                          type="button"
                          onClick={() => setOpenControls((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))}
                          aria-expanded={isOpen}
                          className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-[#faf9fc]"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-white" style={{ background: FACE_BG, boxShadow: ICON_FACE }}>
                            <CatIcon className="h-4 w-4" strokeWidth={2} />
                          </span>
                          <span className="min-w-0 flex-1 text-[16px] font-semibold text-[#1a1a2e]">{cat.title}</span>
                          <span className="shrink-0 text-[13px] text-[#8b8794]">
                            {cat.controls.length} {cat.controls.length === 1 ? "control" : "controls"}
                          </span>
                          <ChevronDown className={`h-5 w-5 shrink-0 text-[#a29daf] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        {isOpen ? (
                          <ul className="divide-y divide-[rgba(176,172,192,0.25)] border-t border-[rgba(176,172,192,0.25)]">
                            {cat.controls.map((control) => (
                              <li key={control.name} className="flex gap-3 px-5 py-4 sm:pl-[4.75rem]">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ background: FACE_BG }}>
                                  <Check className="h-3 w-3" strokeWidth={3} />
                                </span>
                                <span className="min-w-0">
                                  <p className="text-[16px] font-semibold text-[#1a1a2e]">{control.name}</p>
                                  <p className="mt-1 text-[16px] leading-6 text-[#4a4a58]">{control.description}</p>
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* subprocessors */}
            <section className={showSubprocessors ? undefined : "hidden"}>
              <SectionHeading
                id="subprocessors"
                eyebrow="Subprocessors"
                title="Subprocessors"
                description="Dynoz AI engages trusted third-party service providers (“Subprocessors”) to support the delivery, operation, security, and availability of our services. These providers may process customer information on our behalf and are subject to contractual confidentiality, privacy, and security obligations appropriate to the services they provide. We review subprocessors before engagement and periodically assess their suitability. This list may be updated from time to time as our infrastructure and service offerings evolve."
              />
              <div className="mt-8 overflow-hidden rounded-[20px] bg-white" style={cardStyle}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[16px]">
                    <thead>
                      <tr className="border-b border-[rgba(176,172,192,0.3)] bg-[#faf9fc] text-[11px] uppercase tracking-wide text-[#a29daf]">
                        <th className="px-5 py-3 font-semibold">Vendor</th>
                        <th className="px-5 py-3 font-semibold">Service</th>
                        <th className="px-5 py-3 font-semibold">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(176,172,192,0.22)]">
                      {filteredSubprocessors.map((s) => (
                        <tr key={s.vendor} className="align-middle">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-[9px] bg-white" style={{ boxShadow: ICON_RING }}>
                                <Image src={s.logo} alt={`${s.vendor} logo`} fill sizes="36px" className="object-contain p-1.5" />
                              </span>
                              <span className="font-semibold text-[#1a1a2e]">{s.vendor}</span>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-[#4a4a58]">{s.service}</td>
                          <td className="whitespace-nowrap px-5 py-3 text-[#4a4a58]">{s.location}</td>
                        </tr>
                      ))}
                      {filteredSubprocessors.length === 0 ? (
                        <tr>
                          <td colSpan={3} className="px-5 py-8 text-center text-[#8b8794]">
                            No subprocessors match &ldquo;{query}&rdquo;.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-3 text-[12px] text-[#a29daf]">
                Last updated June 2026. This list may be updated from time to time as our services, infrastructure, and
                technology providers evolve.
              </p>
            </section>

            {/* faq */}
            <section className={showFaq ? undefined : "hidden"}>
              <SectionHeading id="faq" eyebrow="FAQ" title="Frequently Asked Questions" />
              <div className="mt-8 space-y-3">
                {filteredFaqs.map((item) => {
                  const isOpen = openFaq === item.q;
                  return (
                    <div key={item.q} className="overflow-hidden rounded-[20px] bg-white" style={cardStyle}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : item.q)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-[#faf9fc]"
                      >
                        <span className="flex-1 text-[16px] font-semibold text-[#1a1a2e]">{item.q}</span>
                        <ChevronDown className={`h-5 w-5 shrink-0 text-[#a29daf] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen ? (
                        <p className="border-t border-[rgba(176,172,192,0.25)] px-5 py-4 text-[16px] leading-6 text-[#4a4a58]">
                          {item.a}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* resources */}
            <section className={showResources ? undefined : "hidden"}>
              <SectionHeading
                id="resources"
                eyebrow="Resources"
                title="Resources"
                description="Access important legal, privacy, security, and compliance information related to Dynoz AI."
              />
              <div className="mt-8 space-y-10">
                {resourceGroups.map((group) => {
                  const items = filteredResources.filter((r) => r.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group}>
                      <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#8b8794]">{group}</h3>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((r) => (
                          <ResourceCard key={r.title} resource={r} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* contact band */}
      <section className="px-6 pb-24">
        <div
          className="mx-auto flex max-w-[1120px] flex-col gap-6 rounded-[28px] bg-white p-8 md:flex-row md:items-center md:justify-between md:p-10"
          style={cardStyle}
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-[10px] text-white" style={{ background: FACE_BG, boxShadow: ICON_FACE }}>
                <ShieldCheck className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <span className="text-[16px] font-bold text-[#1a1a2e]">Dynoz AI Trust Center</span>
            </div>
            <p className="mt-3 max-w-md text-[16px] leading-relaxed text-[#6e6e78]">
              Have a security or compliance question? Our security team is happy to help with documentation requests,
              due diligence, and data-handling questions.
            </p>
          </div>
          <PrimaryButton href={SECURITY_MAILTO} icon={<Mail size={16} strokeWidth={2} />}>
            Contact security team
          </PrimaryButton>
        </div>
      </section>
    </PageShell>
  );
}

function ResourceCard({ resource }: { resource: Resource }) {
  const isView = resource.action === "View";
  const inner: ReactNode = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-[11px] text-white" style={{ background: FACE_BG, boxShadow: ICON_FACE }}>
          <FileText className="h-5 w-5" strokeWidth={2} />
        </span>
        <StatusBadge status={resource.status} />
      </div>
      <h3 className="mt-4 text-[16px] font-semibold text-[#1a1a2e]">{resource.title}</h3>
      <p className="mt-1.5 flex-1 text-[16px] leading-6 text-[#4a4a58]">{resource.description}</p>
      {isView ? (
        <span className="mt-4 inline-flex items-center gap-1 text-[16px] font-semibold text-[#1a1a2e]">
          View
          <ArrowUpRight className="h-4 w-4" />
        </span>
      ) : null}
    </>
  );

  const baseClass = "group flex flex-col rounded-[22px] bg-white p-5";

  if (isView) {
    return (
      <a href={resource.href} className={`${baseClass} transition hover:-translate-y-0.5`} style={cardStyle}>
        {inner}
      </a>
    );
  }
  return (
    <div className={baseClass} style={cardStyle}>
      {inner}
    </div>
  );
}
