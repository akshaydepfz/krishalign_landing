import type { Metadata } from "next";
import { AcademicBackgroundSection } from "@/components/founder/AcademicBackgroundSection";
import { ConnectSection } from "@/components/founder/ConnectSection";
import { EntrepreneurialVisionSection } from "@/components/founder/EntrepreneurialVisionSection";
import { FounderBiographySection } from "@/components/founder/FounderBiographySection";
import { FounderHeroSection } from "@/components/founder/FounderHeroSection";
import { FoundersMessageSection } from "@/components/founder/FoundersMessageSection";
import { InternationalOutlookSection } from "@/components/founder/InternationalOutlookSection";
import { LeadershipPhilosophySection } from "@/components/founder/LeadershipPhilosophySection";
import { ResearchGallerySection } from "@/components/founder/ResearchGallerySection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Founder & CEO — Kundarapu Kartheek | KrishAlign",
  description:
    "Kundarapu Kartheek, Founder and CEO of KrishAlign Private Limited — science-led agriculture, sustainability, and human nutrition.",
};

export default function FounderPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeader activePage="founder" />
      <main className="flex-1">
        <FounderHeroSection />
        <FounderBiographySection />
        <AcademicBackgroundSection />
        <ResearchGallerySection />
        <EntrepreneurialVisionSection />
        <FoundersMessageSection />
        <LeadershipPhilosophySection />
        <InternationalOutlookSection />
        <ConnectSection />
      </main>
      <SiteFooter />
    </div>
  );
}