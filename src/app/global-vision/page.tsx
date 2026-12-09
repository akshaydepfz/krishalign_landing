import type { Metadata } from "next";
import { CollaborationSdgsSection } from "@/components/global-vision/CollaborationSdgsSection";
import { CoreCommitmentsSection } from "@/components/global-vision/CoreCommitmentsSection";
import { EcosystemCircleSection } from "@/components/global-vision/EcosystemCircleSection";
import { GlobalFoodChallengeSection } from "@/components/global-vision/GlobalFoodChallengeSection";
import { GlobalVisionClosingSection } from "@/components/global-vision/GlobalVisionClosingSection";
import { GlobalVisionHeroSection } from "@/components/global-vision/GlobalVisionHeroSection";
import { SoilToHealthJourneySection } from "@/components/global-vision/SoilToHealthJourneySection";
import { VisionMissionSection } from "@/components/global-vision/VisionMissionSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";

export const metadata: Metadata = {
  title: "Global Vision, Mission & Food Security | KrishAlign",
  description:
    "Growing More. Nourishing the World. KrishAlign's global vision for sustainable agriculture and food security.",
};

export default function GlobalVisionPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded />
      <main className="flex-1">
        <GlobalVisionHeroSection />
        <GlobalFoodChallengeSection />
        <VisionMissionSection />
        <CoreCommitmentsSection />
        <EcosystemCircleSection />
        <SoilToHealthJourneySection />
        <CollaborationSdgsSection />
        <GlobalVisionClosingSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}