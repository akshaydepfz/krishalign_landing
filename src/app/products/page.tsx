import type { Metadata } from "next";
import { AgroChemPortfolioSection } from "@/components/products/AgroChemPortfolioSection";
import { B2bPartnershipsSection } from "@/components/products/B2bPartnershipsSection";
import { CropDiscoverySection } from "@/components/products/CropDiscoverySection";
import { NutritionPortfolioSection } from "@/components/products/NutritionPortfolioSection";
import { ProductDivisionsSection } from "@/components/products/ProductDivisionsSection";
import { ProductsHeroSection } from "@/components/products/ProductsHeroSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "KrishAlign Agro Chem, Fertilizers & Biological Products | KrishAlign",
  description:
    "Science-informed agricultural nutrition, crop protection, and biological solutions for responsible crop management.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="products"
        partnerHref={routes.productsB2b}
      />
      <main className="flex-1">
        <ProductsHeroSection />
        <ProductDivisionsSection />
        <NutritionPortfolioSection />
        <AgroChemPortfolioSection />
        <CropDiscoverySection />
        <B2bPartnershipsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}