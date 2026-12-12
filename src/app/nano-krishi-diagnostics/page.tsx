import type { Metadata } from "next";
import { CoreDiagnosticPillarsSection } from "@/components/nano-krishi-diagnostics/CoreDiagnosticPillarsSection";
import { DiagnosticProductsSection } from "@/components/nano-krishi-diagnostics/DiagnosticProductsSection";
import { LabPartnershipsSection } from "@/components/nano-krishi-diagnostics/LabPartnershipsSection";
import { NanoKrishiDiagnosticsHeroSection } from "@/components/nano-krishi-diagnostics/NanoKrishiDiagnosticsHeroSection";
import { PlantClinicSection } from "@/components/nano-krishi-diagnostics/PlantClinicSection";
import { TechnicianAppSection } from "@/components/nano-krishi-diagnostics/TechnicianAppSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Nano Krishi Laboratories, Diagnostic Products & Technician App | KrishAlign",
  description:
    "Laboratory diagnostics, field kits, plant clinics, and the Nano Krishi Technician App connecting science to farmers and advisors.",
};

export default function NanoKrishiDiagnosticsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="innovation"
        partnerHref={routes.nanoKrishiLabPartnerships}
      />
      <main className="flex-1">
        <NanoKrishiDiagnosticsHeroSection />
        <CoreDiagnosticPillarsSection />
        <DiagnosticProductsSection />
        <PlantClinicSection />
        <TechnicianAppSection />
        <LabPartnershipsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}