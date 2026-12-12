import type { Metadata } from "next";
import { DietaryDiscoverySection } from "@/components/fresh-wellness/DietaryDiscoverySection";
import { FoodPartnershipsSection } from "@/components/fresh-wellness/FoodPartnershipsSection";
import { FreshWellnessHeroSection } from "@/components/fresh-wellness/FreshWellnessHeroSection";
import { TwoBrandsSection } from "@/components/fresh-wellness/TwoBrandsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "KrishAlign Fresh, Wellness & Special Dietary Nutrition | KrishAlign",
  description:
    "Traceable fresh produce, wellness foods, and nutrition-aware dietary discovery from KrishAlign Fresh and KrishAlign Wellness.",
};

export default function FreshWellnessNutritionPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <FreshWellnessHeroSection />
        <TwoBrandsSection />
        <DietaryDiscoverySection />
        <FoodPartnershipsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}