import type { Metadata } from "next";
import { ConnectedFarmSection } from "@/components/farmer-solutions/ConnectedFarmSection";
import { DiagnosticsFieldSupportSection } from "@/components/farmer-solutions/DiagnosticsFieldSupportSection";
import { FarmerServicesSection } from "@/components/farmer-solutions/FarmerServicesSection";
import { FarmerSolutionsHeroSection } from "@/components/farmer-solutions/FarmerSolutionsHeroSection";
import { JoinKrishalignSection } from "@/components/farmer-solutions/JoinKrishalignSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Complete Farmer Solutions & Services | KrishAlign",
  description:
    "With farmers at every growing stage — advisory, diagnostics, inputs, technology, and market connectivity.",
};

export default function FarmerSolutionsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="farmerSolutions"
        partnerHref={routes.farmerJoin}
      />
      <main className="flex-1">
        <FarmerSolutionsHeroSection />
        <FarmerServicesSection />
        <DiagnosticsFieldSupportSection />
        <ConnectedFarmSection />
        <JoinKrishalignSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}