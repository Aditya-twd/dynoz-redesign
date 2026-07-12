import { SectionIntro, GradientText } from "@/components/SectionIntro";
import { VoiceAgentsCard } from "./cards/VoiceAgentsCard";
import { HotelTrainedCard } from "./cards/HotelTrainedCard";
import { IntegrationsCard } from "./cards/IntegrationsCard";
import { GuestSupportCard } from "./cards/GuestSupportCard";
import { WorkflowsCard } from "./cards/WorkflowsCard";
import { SpeedCard } from "./cards/SpeedCard";

/**
 * Dynoz hospitality-AI feature section — a premium 6-card bento grid.
 *
 * Grid (desktop / xl):
 *   Row 1:  Voice Agents (6) · Hotel-Trained AI (3) · Integrations (3)
 *   Row 2:  Guest Support (3) · Workflows (3) · Built for Speed (6)
 *
 * Tablet: 2-column · Mobile: single column.
 */
export default function DynozBentoSection() {
  return (
    <section
      className="relative w-full overflow-hidden antialiased"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >

      <div className="relative mx-auto w-full max-w-[1500px] px-6 py-20">
        <SectionIntro
          className="mb-14"
          eyebrow="The platform"
          title={
            <>
              Built to sound human, <GradientText>wired to get things done</GradientText>
            </>
          }
          subtitle="Voice agents trained on your property and plugged into your systems, resolving guest requests from hello to done"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-12">
          {/* Top row */}
          <VoiceAgentsCard />
          <HotelTrainedCard />
          <IntegrationsCard />
          {/* Bottom row */}
          <GuestSupportCard />
          <WorkflowsCard />
          <SpeedCard />
        </div>
      </div>
    </section>
  );
}
