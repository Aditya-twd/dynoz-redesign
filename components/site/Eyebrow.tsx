import type { ReactNode } from "react";

/** Section eyebrow — a plain solid dark pill, no white ring, no gradient. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white"
      style={{ background: "#1a1a2e" }}
    >
      {children}
    </span>
  );
}
