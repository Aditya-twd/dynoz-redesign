"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Paperclip, Check } from "lucide-react";
import { PrimaryButton } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;
const CARD = "0 40px 90px -30px rgba(26,26,46,0.55), 0 2px 8px -5px rgba(84,78,104,0.2)";
const inputCls = "field-neu w-full rounded-xl px-4 py-3 text-[16px]";

type Status = "idle" | "submitting" | "success" | "error";

function Field({ label, htmlFor, optional, children }: { label: string; htmlFor: string; optional?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="flex items-center gap-2 text-[13.5px] font-semibold text-[#1a1a2e]">
        {label}
        {optional && <span className="text-[12px] font-normal text-[#a29daf]">optional</span>}
      </label>
      {children}
    </div>
  );
}

export function ApplyDialog({
  jobTitle,
  jobSlug,
  triggerText = "Apply now",
  className = "",
  compact = false,
  trailingIcon,
}: {
  jobTitle: string;
  jobSlug: string;
  triggerText?: string;
  className?: string;
  compact?: boolean;
  trailingIcon?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    // reset after the exit animation
    setTimeout(() => {
      setStatus("idle");
      setErrorMsg("");
      setFileName("");
    }, 300);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const fd = new FormData(e.currentTarget);
    fd.append("jobTitle", jobTitle);
    fd.append("jobSlug", jobSlug);
    try {
      const [res] = await Promise.all([
        fetch("/api/apply", { method: "POST", body: fd }),
        new Promise<void>((r) => setTimeout(r, 900)),
      ]);
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error || "Something went wrong");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <>
      <PrimaryButton onClick={() => setOpen(true)} className={className} compact={compact} trailingIcon={trailingIcon}>
        {triggerText}
      </PrimaryButton>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ background: "rgba(20,19,28,0.55)", backdropFilter: "blur(6px)", fontFamily: "'Outfit', sans-serif" }}
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ y: 30, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.32, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[28px] bg-white sm:rounded-[28px]"
              style={{ boxShadow: CARD }}
            >
              {/* header */}
              <div className="flex items-start justify-between gap-4 border-b border-[rgba(176,172,192,0.3)] px-7 pb-5 pt-6">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a29daf]">Application</div>
                  <h2 className="mt-1 text-[21px] font-bold tracking-[-0.02em] text-[#1a1a2e]">{jobTitle}</h2>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#6e6e78] transition-colors hover:bg-[#f1f0f5] hover:text-[#1a1a2e]"
                >
                  <X size={18} strokeWidth={2.2} />
                </button>
              </div>

              {/* body */}
              <div className="overflow-y-auto px-7 py-6">
                {status === "success" ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full text-white" style={{ background: "#1a1a2e" }}>
                      <Check size={26} strokeWidth={2.5} />
                    </span>
                    <h3 className="mt-5 text-[20px] font-bold text-[#1a1a2e]">Application sent</h3>
                    <p className="mt-2 max-w-[360px] text-[15px] leading-relaxed text-[#6e6e78]">
                      Thanks for applying, we review every application and will reach out if there is a fit
                    </p>
                    <div className="mt-7">
                      <PrimaryButton onClick={close} variant="secondary" compact>
                        Done
                      </PrimaryButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-5">
                    {/* honeypot */}
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" htmlFor="name">
                        <input id="name" name="name" required autoComplete="name" placeholder="Jane Cooper" className={inputCls} />
                      </Field>
                      <Field label="Email" htmlFor="email">
                        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
                      </Field>
                    </div>

                    <Field label="LinkedIn" htmlFor="linkedin" optional>
                      <input id="linkedin" name="linkedin" placeholder="linkedin.com/in/you" className={inputCls} />
                    </Field>

                    <Field label="Project or portfolio link" htmlFor="project">
                      <input id="project" name="project" required placeholder="A live project, repo, or case study" className={inputCls} />
                    </Field>

                    <Field label="Resume" htmlFor="resume">
                      <label
                        htmlFor="resume"
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[rgba(176,172,192,0.6)] px-4 py-3.5 text-[15px] transition-colors hover:border-[#8b8794]"
                        style={{ background: "#faf9fc" }}
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white" style={{ background: "#1a1a2e" }}>
                          <Paperclip size={15} strokeWidth={2} />
                        </span>
                        <span className={fileName ? "font-medium text-[#1a1a2e]" : "text-[#8b8794]"}>
                          {fileName || "Attach your resume (PDF or DOC)"}
                        </span>
                      </label>
                      <input
                        ref={fileRef}
                        id="resume"
                        name="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                        className="hidden"
                        onChange={(e) => setFileName(e.currentTarget.files?.[0]?.name ?? "")}
                      />
                    </Field>

                    <div className="mt-1 flex flex-wrap items-center justify-end gap-4">
                      {status === "error" && <p className="mr-auto text-[14px] font-medium text-rose-600">{errorMsg || "Please try again"}</p>}
                      <button
                        type="button"
                        onClick={close}
                        className="text-[15px] font-semibold text-[#6e6e78] transition-colors hover:text-[#1a1a2e]"
                      >
                        Cancel
                      </button>
                      <PrimaryButton type="submit" loading={status === "submitting"}>
                        Submit application
                      </PrimaryButton>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
