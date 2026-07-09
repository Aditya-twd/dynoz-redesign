"use client";

interface Stat {
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { value: "100%", label: "Calls Answered" },
  { value: "30+", label: "Languages" },
  { value: "0s", label: "Hold Time" },
  { value: "24/7", label: "Availability" },
];

export default function StatsGrid() {
  return (
    <div
      className="rounded-2xl p-1.5"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(245,240,255,0.45) 100%)",
        backdropFilter: "blur(14px) saturate(150%)",
        WebkitBackdropFilter: "blur(14px) saturate(150%)",
        border: "1px solid rgba(255,255,255,0.95)",
        boxShadow:
          "0 8px 20px -8px rgba(60,50,90,0.14), 0 2px 6px rgba(17,17,17,0.04), inset 0 1px 0 rgba(255,255,255,1)",
      }}
    >
      <div className="grid grid-cols-2 overflow-hidden rounded-xl bg-white/50">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={[
              "flex flex-col gap-0.5 px-5 py-4",
              i % 2 === 0 ? "border-r border-violet-100/80" : "",
              i < 2 ? "border-b border-violet-100/80" : "",
            ].join(" ")}
          >
            <span className="text-[26px] font-bold tracking-[-0.02em] text-violet-500">
              {stat.value}
            </span>
            <span className="text-[13px] text-neutral-500">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
