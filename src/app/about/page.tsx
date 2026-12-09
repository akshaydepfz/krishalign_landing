import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { BusinessPillarsSection } from "@/components/about/BusinessPillarsSection";
import { ChallengesSection } from "@/components/about/ChallengesSection";
import { ContinueExploringSection } from "@/components/about/ContinueExploringSection";
import { CoreValuesSection } from "@/components/about/CoreValuesSection";
import { DifferentiationSection } from "@/components/about/DifferentiationSection";
import { FarmerToConsumerSection } from "@/components/about/FarmerToConsumerSection";
import { GlobalAmbitionsSection } from "@/components/about/GlobalAmbitionsSection";
import { OurStorySection } from "@/components/about/OurStorySection";
import { PhilosophySection } from "@/components/about/PhilosophySection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "About KrishAlign — Beyond Agriculture. Towards a Healthier World.",
  description:
    "KrishAlign Private Limited is a science-led agricultural, biotechnology, digital intelligence, and human nutrition enterprise.",
};

export default function AboutPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeader activePage="about" />
      <main className="flex-1">
        <AboutHeroSection />
        <OurStorySection />
        <ChallengesSection />
        <DifferentiationSection />
        <BusinessPillarsSection />
        <FarmerToConsumerSection />
        <PhilosophySection />
        <CoreValuesSection />
        <GlobalAmbitionsSection />
        <ContinueExploringSection />
      </main>
      <SiteFooter />
    </div>
  );
}