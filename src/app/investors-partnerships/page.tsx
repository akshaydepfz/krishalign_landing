import type { Metadata } from "next";
import { CorporateRoadmapSection } from "@/components/investors-partnerships/CorporateRoadmapSection";
import { EitFoodSection } from "@/components/investors-partnerships/EitFoodSection";
import { InvestorEnquiriesSection } from "@/components/investors-partnerships/InvestorEnquiriesSection";
import { InvestorsHeroSection } from "@/components/investors-partnerships/InvestorsHeroSection";
import { MarketContextSection } from "@/components/investors-partnerships/MarketContextSection";
import { SevenPillarsSection } from "@/components/investors-partnerships/SevenPillarsSection";
import { StrategicPartnershipsSection } from "@/components/investors-partnerships/StrategicPartnershipsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Investors, EIT Food & Strategic Partnerships | KrishAlign",
  description:
    "Investment and partnership pathways across agriculture, labs, digital technology, and food innovation—with clear EIT Food collaboration framing.",
};

export default function InvestorsPartnershipsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="globalImpact"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <InvestorsHeroSection />
        <MarketContextSection />
        <SevenPillarsSection />
        <EitFoodSection />
        <StrategicPartnershipsSection />
        <CorporateRoadmapSection />
        <InvestorEnquiriesSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}