import type { Metadata } from "next";
import { CulinaryApplicationsSection } from "@/components/natural-fruit-sweeteners/CulinaryApplicationsSection";
import { FruitSweetenerCollectionSection } from "@/components/natural-fruit-sweeteners/FruitSweetenerCollectionSection";
import { InformedChoicesSection } from "@/components/natural-fruit-sweeteners/InformedChoicesSection";
import { NaturalFruitSweetenersHeroSection } from "@/components/natural-fruit-sweeteners/NaturalFruitSweetenersHeroSection";
import { OrchardValueSection } from "@/components/natural-fruit-sweeteners/OrchardValueSection";
import { SweetenerStandardsB2bSection } from "@/components/natural-fruit-sweeteners/SweetenerStandardsB2bSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Natural Fruit Sweeteners & Sugar Alternatives | KrishAlign",
  description:
    "Fruit-derived sweeteners for modern culinary experiences—transparent ingredients, informed choices, and orchard value addition.",
};

export default function NaturalFruitSweetenersPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <NaturalFruitSweetenersHeroSection />
        <FruitSweetenerCollectionSection />
        <InformedChoicesSection />
        <CulinaryApplicationsSection />
        <OrchardValueSection />
        <SweetenerStandardsB2bSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}