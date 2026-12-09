import type { Metadata } from "next";
import { AwardsSection } from "@/components/journey/AwardsSection";
import { CollaborationsSection } from "@/components/journey/CollaborationsSection";
import { CorporateTimelineSection } from "@/components/journey/CorporateTimelineSection";
import { FutureRoadmapSection } from "@/components/journey/FutureRoadmapSection";
import { JourneyClosingSection } from "@/components/journey/JourneyClosingSection";
import { JourneyHeroSection } from "@/components/journey/JourneyHeroSection";
import { ScientificProgressSection } from "@/components/journey/ScientificProgressSection";
import { WhereItBeganSection } from "@/components/journey/WhereItBeganSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Our Journey, Awards & Achievements | KrishAlign",
  description:
    "KrishAlign's evolution from agricultural foundations to international scientific and nutritional innovation.",
};

export default function JourneyPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeader activePage="journey" />
      <main className="flex-1">
        <JourneyHeroSection />
        <WhereItBeganSection />
        <CorporateTimelineSection />
        <ScientificProgressSection />
        <AwardsSection />
        <CollaborationsSection />
        <FutureRoadmapSection />
        <JourneyClosingSection />
      </main>
      <SiteFooter />
    </div>
  );
}