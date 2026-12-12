import type { Metadata } from "next";
import { FarmToFoodSection } from "@/components/food-innovation/FarmToFoodSection";
import { FoodInnovationHeroSection } from "@/components/food-innovation/FoodInnovationHeroSection";
import { FoodInnovationPartnershipsSection } from "@/components/food-innovation/FoodInnovationPartnershipsSection";
import { TraditionalRootsSection } from "@/components/food-innovation/TraditionalRootsSection";
import { ValueAddedPortfolioSection } from "@/components/food-innovation/ValueAddedPortfolioSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Food Innovation & Value-Added Products | KrishAlign",
  description:
    "Beyond the harvest—farm-to-food value addition, whole-grain portfolios, and authentic regional crops for modern kitchens.",
};

export default function FoodInnovationPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <FoodInnovationHeroSection />
        <FarmToFoodSection />
        <ValueAddedPortfolioSection />
        <TraditionalRootsSection />
        <FoodInnovationPartnershipsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}