import type { Metadata } from "next";
import { HealthInterestsSection } from "@/components/krishalign-wellness/HealthInterestsSection";
import { KrishAlignWellnessHeroSection } from "@/components/krishalign-wellness/KrishAlignWellnessHeroSection";
import { WellnessB2bSection } from "@/components/krishalign-wellness/WellnessB2bSection";
import { WellnessPortfolioSection } from "@/components/krishalign-wellness/WellnessPortfolioSection";
import { WellnessTransparencySection } from "@/components/krishalign-wellness/WellnessTransparencySection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "KrishAlign Wellness | KrishAlign",
  description:
    "Nutrition that understands your needs—wellness portfolio, dietary discovery, transparent labelling, and quality readiness.",
};

export default function KrishAlignWellnessPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <KrishAlignWellnessHeroSection />
        <WellnessPortfolioSection />
        <WellnessTransparencySection />
        <HealthInterestsSection />
        <WellnessB2bSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}