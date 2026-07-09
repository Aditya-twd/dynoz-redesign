"use client";

/* ------------------------------------------------------------------ *
 * BACKUP — the previous row-based industry section, kept so we can
 * swap back if the console layout doesn't stick.
 *
 * To restore: replace the contents of DynozIndustrySection.tsx with
 * this file (rename the export back to DynozIndustrySection). It uses
 * IndustryConnectors (badge -> card wires + scroll-tracking laser) and
 * IndustryVisualCard (accent-framed photo card with the title below),
 * both still on disk.
 * ------------------------------------------------------------------ */

import { useRef } from "react";
import { Reveal } from "./components/Reveal";
import IndustryRoiCalculator from "./IndustryRoiCalculator";
import { LiveCallBadge } from "./components/LiveCallBadge";
import IndustryConnectors from "./components/IndustryConnectors";
import { IndustryVisualCard } from "./components/IndustryVisualCard";
import { HospitalsPanel } from "./industries/HospitalsPanel";
import { RestaurantsPanel } from "./industries/RestaurantsPanel";
import { OTAsPanel } from "./industries/OTAsPanel";
import { AirportsPanel } from "./industries/AirportsPanel";
import { HotelsPanel } from "./industries/HotelsPanel";

interface IndustryRow {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  accent: string;
  panel: React.ReactNode;
}

const INDUSTRIES: IndustryRow[] = [
  {
    id: "hospitals",
    title: "Hospitals",
    image: "/industries/hospital-photo.jpg",
    imageAlt: "Hospital ward with a row of made-up patient beds",
    accent: "#1a1a2e",
    panel: <HospitalsPanel />,
  },
  {
    id: "restaurants",
    title: "Restaurants",
    image: "/industries/restaurant-photo.jpg",
    imageAlt: "Upscale restaurant dining room set for service",
    accent: "#1a1a2e",
    panel: <RestaurantsPanel />,
  },
  {
    id: "otas",
    title: "OTAs",
    image: "/industries/ota-photo.jpg",
    imageAlt: "Aerial view of an island resort with overwater villas",
    accent: "#1a1a2e",
    panel: <OTAsPanel />,
  },
  {
    id: "airports",
    title: "Airports",
    image: "/industries/airport-photo.jpg",
    imageAlt: "Airliner landing over an airport runway",
    accent: "#1a1a2e",
    panel: <AirportsPanel />,
  },
  {
    id: "hotels",
    title: "Hotels",
    image: "/industries/hotel-photo.jpg",
    imageAlt: "Warmly lit hotel room with a made king bed",
    accent: "#1a1a2e",
    panel: <HotelsPanel />,
  },
];

export default function DynozIndustrySectionRows() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef(
    INDUSTRIES.map(() => ({ current: null as HTMLDivElement | null }))
  ).current;

  return (
    <section
      className="relative w-full overflow-hidden antialiased"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      <div
        ref={containerRef}
        className="relative mx-auto w-full max-w-[1200px] px-6 pb-24 lg:pb-32"
      >
        {/* flow wires: live call -> card 1 -> card 2 -> ... (desktop only) */}
        <IndustryConnectors
          refs={{ container: containerRef, badge: badgeRef, cards: cardRefs }}
        />

        {/* live call anchor — sits at the top so it meets the hero lines' common point */}
        <div className="flex justify-center">
          <div ref={badgeRef}>
            <LiveCallBadge />
          </div>
        </div>

        {/* alternating industry rows */}
        <div className="space-y-28 lg:mt-32 lg:space-y-44">
          {INDUSTRIES.map((industry, i) => {
            const imageRight = i % 2 === 1;
            return (
              <div
                key={industry.id}
                id={industry.id}
                className="grid scroll-mt-28 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24"
              >
                <div
                  ref={(el) => {
                    cardRefs[i].current = el;
                  }}
                  className={imageRight ? "lg:order-2" : ""}
                >
                  <Reveal>
                    <IndustryVisualCard
                      src={industry.image}
                      alt={industry.imageAlt}
                      title={industry.title}
                      accent={industry.accent}
                    />
                  </Reveal>
                </div>

                {/* info panel */}
                <Reveal delay={0.12} className={imageRight ? "lg:order-1" : ""}>
                  {industry.panel}
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* ROI calculator — 5 industry modes, right after the last row */}
        <Reveal>
          <IndustryRoiCalculator />
        </Reveal>
      </div>
    </section>
  );
}
