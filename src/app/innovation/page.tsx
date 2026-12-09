import type { Metadata } from "next";
import { DiagnosticServicesSection } from "@/components/innovation/DiagnosticServicesSection";
import { DigitalLabReportsSection } from "@/components/innovation/DigitalLabReportsSection";
import { InnovationHeroSection } from "@/components/innovation/InnovationHeroSection";
import { LabEnquiriesSection } from "@/components/innovation/LabEnquiriesSection";
import { SoilHealthSection } from "@/components/innovation/SoilHealthSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Nano Krishi Laboratories & Agricultural Diagnostics | KrishAlign",
  description:
    "Connecting agricultural diagnostics with practical farming decisions through Nano Krishi Laboratories.",
};

export default function InnovationPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="innovation"
        partnerHref={routes.innovationLabEnquiries}
      />
      <main className="flex-1">
        <InnovationHeroSection />
        <DiagnosticServicesSection />
        <SoilHealthSection />
        <DigitalLabReportsSection />
        <LabEnquiriesSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}