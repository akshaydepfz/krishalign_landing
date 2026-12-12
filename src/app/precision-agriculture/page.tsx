import type { Metadata } from "next";
import { CropHealthZoningSection } from "@/components/precision-agriculture/CropHealthZoningSection";
import { DigitalAppsConnectedSection } from "@/components/precision-agriculture/DigitalAppsConnectedSection";
import { FlyingCropDoctorSection } from "@/components/precision-agriculture/FlyingCropDoctorSection";
import { PrecisionAgricultureHeroSection } from "@/components/precision-agriculture/PrecisionAgricultureHeroSection";
import { PrecisionImpactClosingSection } from "@/components/precision-agriculture/PrecisionImpactClosingSection";
import { ResponsibleInnovationSection } from "@/components/precision-agriculture/ResponsibleInnovationSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "AI Drones, Digital Agriculture & Precision Farming | KrishAlign",
  description:
    "Intelligent crop monitoring, precision zoning, and connected KrishAlign digital agriculture concepts supporting responsible farming decisions.",
};

export default function PrecisionAgriculturePage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="innovation"
        partnerHref={routes.precisionAgricultureEnquiries}
      />
      <main className="flex-1">
        <PrecisionAgricultureHeroSection />
        <FlyingCropDoctorSection />
        <CropHealthZoningSection />
        <DigitalAppsConnectedSection />
        <ResponsibleInnovationSection />
        <PrecisionImpactClosingSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}