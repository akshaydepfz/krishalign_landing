import type { Metadata } from "next";
import { EcosystemClosingSection } from "@/components/product-ecosystem/EcosystemClosingSection";
import { EcosystemValueChainSection } from "@/components/product-ecosystem/EcosystemValueChainSection";
import { EightIntegratedDivisionsSection } from "@/components/product-ecosystem/EightIntegratedDivisionsSection";
import { ProductEcosystemHeroSection } from "@/components/product-ecosystem/ProductEcosystemHeroSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Innovation & Complete KrishAlign Product Ecosystem | KrishAlign",
  description:
    "Eight integrated KrishAlign divisions connecting crop nutrition, diagnostics, precision agriculture, digital applications, and human nutrition.",
};

export default function ProductEcosystemPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="innovation"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <ProductEcosystemHeroSection />
        <EightIntegratedDivisionsSection />
        <EcosystemValueChainSection />
        <EcosystemClosingSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}