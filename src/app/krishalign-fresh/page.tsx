import type { Metadata } from "next";
import { FreshCatalogueSection } from "@/components/krishalign-fresh/FreshCatalogueSection";
import { FreshConnectSection } from "@/components/krishalign-fresh/FreshConnectSection";
import { FreshNutritionDiscoverySection } from "@/components/krishalign-fresh/FreshNutritionDiscoverySection";
import { KrishAlignFreshHeroSection } from "@/components/krishalign-fresh/KrishAlignFreshHeroSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "KrishAlign Fresh | KrishAlign",
  description:
    "Traceable fresh produce from participating growers—greens, orchard fruits, staples, and nutrition-aware food discovery.",
};

export default function KrishAlignFreshPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <KrishAlignFreshHeroSection />
        <FreshCatalogueSection />
        <FreshNutritionDiscoverySection />
        <FreshConnectSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}