import type { Metadata } from "next";
import { PlantBasedPartnershipsSection } from "@/components/vegetarian-vegan/PlantBasedPartnershipsSection";
import { PlantBasedPortfolioSection } from "@/components/vegetarian-vegan/PlantBasedPortfolioSection";
import { TwoCollectionsSection } from "@/components/vegetarian-vegan/TwoCollectionsSection";
import { VegetarianVeganHeroSection } from "@/components/vegetarian-vegan/VegetarianVeganHeroSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Vegetarian & Vegan Product Collection | KrishAlign",
  description:
    "Plant-based food innovation—vegetarian staples, vegan-suitable ranges, and a transparent plant-based portfolio.",
};

export default function VegetarianVeganProductsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <VegetarianVeganHeroSection />
        <TwoCollectionsSection />
        <PlantBasedPortfolioSection />
        <PlantBasedPartnershipsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}