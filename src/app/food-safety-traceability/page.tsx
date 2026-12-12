import type { Metadata } from "next";
import { FarmToForkPathwaySection } from "@/components/food-safety-traceability/FarmToForkPathwaySection";
import { FoodSafetyEnquiriesSection } from "@/components/food-safety-traceability/FoodSafetyEnquiriesSection";
import { FoodSafetyHeroSection } from "@/components/food-safety-traceability/FoodSafetyHeroSection";
import { ScientificRigourSection } from "@/components/food-safety-traceability/ScientificRigourSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Food Safety, Quality & Traceability | KrishAlign",
  description:
    "Farm-to-fork pathway, batch quality checks, and Nano Krishi-informed scientific rigour for transparent food products.",
};

export default function FoodSafetyTraceabilityPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <FoodSafetyHeroSection />
        <FarmToForkPathwaySection />
        <ScientificRigourSection />
        <FoodSafetyEnquiriesSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}