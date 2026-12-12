import type { Metadata } from "next";
import { SdgAlignmentSection } from "@/components/sustainability/SdgAlignmentSection";
import { SustainabilityActionSection } from "@/components/sustainability/SustainabilityActionSection";
import { SustainabilityHeroSection } from "@/components/sustainability/SustainabilityHeroSection";
import { ThreeDimensionsSection } from "@/components/sustainability/ThreeDimensionsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sustainability & Social Impact | KrishAlign",
  description:
    "People, planet, and prosperity—responsible agriculture, natural resource stewardship, and sustainable rural opportunity.",
};

export default function SustainabilitySocialImpactPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="globalImpact"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <SustainabilityHeroSection />
        <ThreeDimensionsSection />
        <SdgAlignmentSection />
        <SustainabilityActionSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}