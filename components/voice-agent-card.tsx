"use client";

import { Users, CalendarCheck } from "lucide-react";

/* Waveform bar heights (px). Transcript waves are static (past utterances);
   the center wave animates because the agent is actively listening. */
const ES_BARS = [10, 16, 12, 24, 15, 20, 31, 18, 13, 22, 17, 27, 15, 19, 24, 14, 30, 17, 20, 15, 26, 18, 12, 22, 17, 28, 15, 20, 13, 18, 15, 12, 17, 10];
const EN_BARS = [9, 14, 11, 22, 18, 13, 26, 16, 20, 12, 28, 15, 19, 24, 14, 9, 22, 17, 13, 25, 16, 20, 12, 18, 27, 15, 11, 21, 16, 13, 19, 12, 15, 9];
const LISTEN_BARS = [6, 12, 8, 18, 10, 14, 9, 20, 11, 15, 8, 12, 6];

function Wave({ bars, from, to }: { bars: number[]; from: string; to: string }) {
  const max = Math.max(...bars);
  return (
    <div className="flex items-center gap-[3px]" style={{ height: max }} aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          className="rounded-full"
          style={{ width: 3, height: h, background: `linear-gradient(180deg, ${from}, ${to})` }}
        />
      ))}
    </div>
  );
}

/* Red "recording" mark — concentric ring + center dot */
function RecordIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="8" fill="#ef4444" />
      <circle cx="10" cy="10" r="4.2" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="10" cy="10" r="1.4" fill="#fff" />
    </svg>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/[0.06]">
      {children}
    </div>
  );
}

export function VoiceAgentCard() {
  return (
    <div className="w-full max-w-4xl rounded-[28px] bg-white p-6 text-left shadow-[0_24px_70px_-24px_rgba(40,30,80,0.30)] ring-1 ring-black/[0.05] md:p-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.05fr_0.8fr_1fr] md:items-start md:gap-7">
        {/* ── Transcript ─────────────────────────── */}
        <div className="flex flex-col">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-black/[0.06]">
            <span className="relative flex h-2 w-2">
              <span className="va-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
            </span>
            <span className="text-[13px] font-semibold text-[#1f2937]">Live Call</span>
          </div>

          <p className="mt-6 text-[15px] font-semibold leading-snug text-[#111827]">
            ¿Puedo hacer el check-in temprano?
          </p>
          <div className="mt-3">
            <Wave bars={ES_BARS} from="#a78bfa" to="#7c3aed" />
          </div>

          <div className="mt-6 flex items-center gap-1.5 text-[12px] font-medium text-[#94a3b8]">
            <span>ES</span>
            <span aria-hidden>→</span>
            <span>EN</span>
          </div>
          <p className="mt-2 text-[15px] font-semibold leading-snug text-[#111827]">
            Can I check-in early?
          </p>
          <div className="mt-3">
            <Wave bars={EN_BARS} from="#60a5fa" to="#3b82f6" />
          </div>
        </div>

        {/* ── Listening orb ──────────────────────── */}
        <div className="flex flex-col items-center justify-center py-2 md:py-6">
          <div className="relative">
            <div
              className="va-orb relative h-[120px] w-[120px] rounded-full"
              style={{
                background: "linear-gradient(145deg, #ffffff 0%, #ebe8f6 46%, #d3cdea 100%)",
                boxShadow:
                  "17px 17px 34px rgba(146,134,194,0.52), -14px -14px 30px #ffffff, inset 7px 7px 14px rgba(255,255,255,0.92), inset -11px -13px 22px rgba(138,126,184,0.36)",
              }}
              aria-hidden
            >
              {/* faint lavender core keeps the AI-orb identity within the soft-UI shell */}
              <span
                className="absolute rounded-full"
                style={{
                  top: "25%",
                  left: "25%",
                  width: "50%",
                  height: "50%",
                  background: "radial-gradient(circle at 38% 34%, rgba(188,168,250,0.50), rgba(150,148,235,0.12) 68%, transparent)",
                  filter: "blur(5px)",
                }}
              />
            </div>
          </div>

          <p className="mt-7 text-[15px] font-semibold text-[#1f2937]">Listening…</p>
          <div className="mt-3 flex items-center gap-[3px]" aria-hidden>
            {LISTEN_BARS.map((h, i) => (
              <span
                key={i}
                className="va-listen-bar rounded-full bg-[#94a3b8]"
                style={{ width: 3, height: h, animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
        </div>

        {/* ── Status ─────────────────────────────── */}
        <div className="flex flex-col">
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <Tile><Users size={19} className="text-[#1e293b]" strokeWidth={2} /></Tile>
              <div className="leading-tight">
                <p className="text-[14px] font-semibold text-[#111827]">0 Human Agents</p>
                <p className="text-[13px] text-[#94a3b8]">100% Automated</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tile><RecordIcon /></Tile>
              <div className="leading-tight">
                <p className="text-[13px] text-[#6b7280]">Connected to</p>
                <p className="text-[14px] font-semibold text-[#111827]">OPERA PMS</p>
                <p className="text-[13px] text-[#94a3b8]">Live Sync</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Tile><CalendarCheck size={19} className="text-[#7c3aed]" strokeWidth={2} /></Tile>
              <div className="leading-tight">
                <p className="text-[14px] font-semibold text-[#111827]">Reservation Found</p>
                <p className="whitespace-nowrap text-[13px] text-[#94a3b8]">John Doe · 12 May 2024</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e7f8ec] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
              <span className="text-[13px] font-semibold text-[#16a34a]">Call in Progress</span>
            </span>
            <span className="text-[15px] font-semibold tabular-nums tracking-tight text-[#1f2937]">02:37</span>
          </div>
        </div>
      </div>
    </div>
  );
}
