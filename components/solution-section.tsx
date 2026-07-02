"use client";

/*
  "Solution" node-graph section: a central Dynoz pill with rounded connector lines
  branching left/right to integration cards and down to three feature cards.
  The graph is drawn at a fixed 960px design width so the SVG connectors line up
  exactly with the card edges; it scrolls horizontally on small screens.
*/

const LINE = "#c9c8d3";

function IntegrationCard({
  name,
  tone,
  className,
}: {
  name: string;
  tone: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-2.5 rounded-2xl bg-white px-4 ${className ?? ""}`}
      style={{ height: 52, boxShadow: "0 4px 16px rgba(30,20,60,0.08)" }}
    >
      <span className="h-5 w-5 rounded-md" style={{ background: tone }} />
      <span className="text-[17px] font-semibold text-gray-800">{name}</span>
    </div>
  );
}

export function SolutionSection() {
  return (
    <section className="w-full bg-[#f1f0f4] py-20">
      {/* header */}
      <div className="mx-auto max-w-2xl px-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold tracking-wider text-gray-500 shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-400" /> SOLUTION
        </span>
        <h2
          className="mt-5 text-gray-900"
          style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif", fontWeight: 600, fontSize: "clamp(1.9rem, 4vw, 2.9rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
        >
          Plug Dynoz into the systems your property already runs on
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-gray-500">
          Effortlessly integrate with your PMS and tools — Dynoz handles calls, bookings and
          requests seamlessly behind the scenes.
        </p>
      </div>

      {/* graph */}
      <div className="mt-12 w-full overflow-x-auto pb-4">
        <div className="relative mx-auto" style={{ width: 960 }}>
          {/* connector lines (node area is 960 x 200) */}
          <div className="relative" style={{ height: 200 }}>
            <svg
              className="absolute inset-0"
              width={960}
              height={200}
              viewBox="0 0 960 200"
              fill="none"
              style={{ overflow: "visible" }}
            >
              {/* left bracket ("]" opening left) + pill stub */}
              <path d="M 190 40 H 330 Q 340 40 340 50 V 130 Q 340 140 330 140 H 190" stroke={LINE} strokeWidth="1.5" />
              <path d="M 340 90 H 392" stroke={LINE} strokeWidth="1.5" />
              {/* right bracket ("[" opening right) + pill stub */}
              <path d="M 770 40 H 630 Q 620 40 620 50 V 130 Q 620 140 630 140 H 770" stroke={LINE} strokeWidth="1.5" />
              <path d="M 568 90 H 620" stroke={LINE} strokeWidth="1.5" />
              {/* pill down to the distribution bar */}
              <path d="M 480 113 V 160" stroke={LINE} strokeWidth="1.5" />
              {/* distribution bar (inverted-U) spanning the three feature-card centers */}
              <path d="M 145 200 V 172 Q 145 160 157 160 H 803 Q 815 160 815 172 V 200" stroke={LINE} strokeWidth="1.5" />
              {/* middle drop */}
              <path d="M 480 160 V 200" stroke={LINE} strokeWidth="1.5" />
              {/* connection nodes on the pill stubs */}
              <circle cx="340" cy="90" r="2.5" fill={LINE} />
              <circle cx="620" cy="90" r="2.5" fill={LINE} />
            </svg>

            {/* integration cards */}
            <IntegrationCard name="OPERA" tone="#ef5da8" className="left-[30px] top-[14px]" />
            <IntegrationCard name="Mews" tone="#f6a821" className="left-[30px] top-[114px]" />
            <IntegrationCard name="Cloudbeds" tone="#3b82f6" className="right-[30px] top-[14px]" />
            <IntegrationCard name="Salesforce" tone="#a855f7" className="right-[30px] top-[114px]" />

            {/* central Dynoz pill */}
            <div
              className="absolute left-1/2 top-[67px] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-6"
              style={{
                height: 46,
                background: "#131217",
                boxShadow: "0 8px 24px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2" strokeDasharray="3 3" />
              </svg>
              <span className="text-[17px] font-semibold text-white">Dynoz</span>
            </div>
          </div>

          {/* three feature cards */}
          <div className="mt-0 grid" style={{ gridTemplateColumns: "290px 290px 290px", columnGap: 45 }}>
            <FeatureCard
              icon="📞"
              title="Call transparency"
              desc="Gain real-time insight into every guest call — answered, booked and resolved."
              gradient="linear-gradient(160deg, #efe7fb 0%, #f6effc 60%, #ffffff 100%)"
            >
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">
                <div className="text-[11px] text-gray-500">Calls today</div>
                <div className="flex items-end gap-1">
                  <span className="text-[34px] font-semibold leading-none text-gray-900">284</span>
                  <span className="mb-1 text-[12px] text-gray-500">calls</span>
                </div>
                <div className="my-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                  <div className="h-full rounded-full" style={{ width: "72%", background: "linear-gradient(90deg,#a78bfa,#f0abfc,#fbbf24)" }} />
                </div>
                <div className="grid grid-cols-4 gap-1 text-center">
                  {[["266", "Answered"], ["198", "Booked"], ["21", "Transfer"], ["18", "Missed"]].map(([n, l]) => (
                    <div key={l}>
                      <div className="text-[15px] font-semibold text-gray-900">{n}</div>
                      <div className="text-[9px] text-gray-400">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              icon="🗂️"
              title="Reservation sync"
              desc="Bookings flow straight into your PMS with clear, up-to-date status."
              gradient="linear-gradient(160deg, #e5eefb 0%, #eef4fc 60%, #ffffff 100%)"
            >
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">
                <div className="mb-2 text-[12px] font-medium text-gray-800">Booking status</div>
                {[
                  ["Requested", "#93c5fd", "88%"],
                  ["Confirmed", "#a78bfa", "64%"],
                  ["Checked-in", "#f472b6", "42%"],
                  ["Departed", "#34d399", "26%"],
                ].map(([label, color, w]) => (
                  <div key={label} className="mb-1.5">
                    <div className="text-[10px] text-gray-500">{label}</div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                      <div className="h-full rounded-full" style={{ width: w as string, background: color as string }} />
                    </div>
                  </div>
                ))}
              </div>
            </FeatureCard>

            <FeatureCard
              icon="🧾"
              title="Guest portal"
              desc="Give guests a clear overview of their stay, requests and agreements."
              gradient="linear-gradient(160deg, #fdece1 0%, #fdf3ec 60%, #ffffff 100%)"
            >
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">
                <div className="mb-2 text-[12px] font-medium text-gray-800">Hello Alexander M.</div>
                <div className="flex gap-2">
                  <div className="flex-1 rounded-lg bg-white p-2 shadow-sm">
                    <div className="text-[10px] text-gray-500">Nights</div>
                    <div className="text-[26px] font-semibold leading-none text-gray-900">4</div>
                    <div className="mt-1 text-[9px] text-gray-400">Sea-view suite</div>
                  </div>
                  <div className="flex-1 rounded-lg bg-white p-2 shadow-sm">
                    <div className="text-[10px] text-gray-500">Requests</div>
                    <div className="text-[26px] font-semibold leading-none text-gray-900">6</div>
                    <div className="mt-1 text-[9px] text-gray-400">All resolved</div>
                  </div>
                </div>
              </div>
            </FeatureCard>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
  gradient,
  children,
}: {
  icon: string;
  title: string;
  desc: string;
  gradient: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-col rounded-3xl p-5 text-left"
      style={{ background: gradient, boxShadow: "0 10px 30px rgba(30,20,60,0.07)", border: "1px solid rgba(255,255,255,0.6)" }}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <span className="text-[15px]">{icon}</span>
        <span className="text-[15px] font-semibold text-gray-900">{title}</span>
      </div>
      <p className="mb-4 text-[12px] leading-relaxed text-gray-500">{desc}</p>
      <div className="mt-auto">{children}</div>
    </div>
  );
}
