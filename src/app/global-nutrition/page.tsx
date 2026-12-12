import type { Metadata } from "next";
import { DietaryBuildingBlocksSection } from "@/components/global-nutrition/DietaryBuildingBlocksSection";
import { GlobalNutritionActionSection } from "@/components/global-nutrition/GlobalNutritionActionSection";
import { GlobalNutritionHeroSection } from "@/components/global-nutrition/GlobalNutritionHeroSection";
import { LifeCourseNutritionSection } from "@/components/global-nutrition/LifeCourseNutritionSection";
import { UnderstandingHiddenHungerSection } from "@/components/global-nutrition/UnderstandingHiddenHungerSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Global Nutrition, Malnutrition & Hidden Hunger | KrishAlign",
  description:
    "Hidden hunger, micronutrient pillars, and life-course nutrition—linking agriculture to dietary diversity worldwide.",
};

export default function GlobalNutritionPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="globalImpact"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <GlobalNutritionHeroSection />
        <UnderstandingHiddenHungerSection />
        <DietaryBuildingBlocksSection />
        <LifeCourseNutritionSection />
        <GlobalNutritionActionSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}