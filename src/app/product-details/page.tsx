import type { Metadata } from "next";
import { CulinaryExperiencesSection } from "@/components/product-details/CulinaryExperiencesSection";
import { IngredientDietarySection } from "@/components/product-details/IngredientDietarySection";
import { NutritionProfileSection } from "@/components/product-details/NutritionProfileSection";
import { ProductDetailsHeaderSection } from "@/components/product-details/ProductDetailsHeaderSection";
import { ProductQualitySection } from "@/components/product-details/ProductQualitySection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Product Details & Nutritional Information | KrishAlign",
  description:
    "Reusable product template—stone-milled whole millet flour with nutritional profile placeholders, ingredients, and culinary uses.",
};

export default function ProductDetailsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <ProductDetailsHeaderSection />
        <NutritionProfileSection />
        <IngredientDietarySection />
        <CulinaryExperiencesSection />
        <ProductQualitySection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}