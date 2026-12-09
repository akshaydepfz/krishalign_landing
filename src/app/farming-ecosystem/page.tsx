import type { Metadata } from "next";
import { BenefitsClosingSection } from "@/components/farming-ecosystem/BenefitsClosingSection";
import { CropLifecycleSection } from "@/components/farming-ecosystem/CropLifecycleSection";
import { FarmerRealitySection } from "@/components/farming-ecosystem/FarmerRealitySection";
import { FarmingEcosystemHeroSection } from "@/components/farming-ecosystem/FarmingEcosystemHeroSection";
import { FarmingPhilosophySection } from "@/components/farming-ecosystem/FarmingPhilosophySection";
import { IntegratedApproachSection } from "@/components/farming-ecosystem/IntegratedApproachSection";
import { ProductEcosystemSection } from "@/components/farming-ecosystem/ProductEcosystemSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";

export const metadata: Metadata = {
  title: "KrishAlign Integrated Farming Ecosystem",
  description:
    "One farmer, one connected ecosystem — products, science, technology and market support across the growing journey.",
};

export default function FarmingEcosystemPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded activeNav="agriculture" />
      <main className="flex-1">
        <FarmingEcosystemHeroSection />
        <FarmerRealitySection />
        <IntegratedApproachSection />
        <CropLifecycleSection />
        <FarmingPhilosophySection />
        <ProductEcosystemSection />
        <BenefitsClosingSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}