import type { Metadata } from "next";
import { AdvisorySupportSection } from "@/components/farmer-advisor-apps/AdvisorySupportSection";
import { FarmerAdvisorAppsHeroSection } from "@/components/farmer-advisor-apps/FarmerAdvisorAppsHeroSection";
import { FarmerProductAccessSection } from "@/components/farmer-advisor-apps/FarmerProductAccessSection";
import { JoinFarmerAdvisorSection } from "@/components/farmer-advisor-apps/JoinFarmerAdvisorSection";
import { SeasonCompanionSection } from "@/components/farmer-advisor-apps/SeasonCompanionSection";
import { StakeholderValueSection } from "@/components/farmer-advisor-apps/StakeholderValueSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Farmer & Advisor Applications | KrishAlign",
  description:
    "KrishAlign Farmer and Advisor mobile applications connecting growers to inputs, Nano Krishi diagnostics, expert guidance, and market opportunities.",
};

export default function FarmerAdvisorAppsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="digitalEcosystem"
        partnerHref={routes.farmerAdvisorFarmerJoin}
      />
      <main className="flex-1">
        <FarmerAdvisorAppsHeroSection />
        <FarmerProductAccessSection />
        <AdvisorySupportSection />
        <SeasonCompanionSection />
        <StakeholderValueSection />
        <JoinFarmerAdvisorSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}