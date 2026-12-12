import type { Metadata } from "next";
import { DigitalEarlyAccessSection } from "@/components/digital-ecosystem/DigitalEarlyAccessSection";
import { DigitalEcosystemHeroSection } from "@/components/digital-ecosystem/DigitalEcosystemHeroSection";
import { SevenApplicationsSection } from "@/components/digital-ecosystem/SevenApplicationsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "All Seven KrishAlign Digital Applications | KrishAlign",
  description:
    "Seven connected KrishAlign applications for farmers, advisors, Nano Krishi technicians, fresh food, wellness, delivery, and enterprise administration.",
};

export default function DigitalEcosystemPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="digitalEcosystem"
        partnerHref={routes.digitalEcosystemEarlyAccess}
      />
      <main className="flex-1">
        <DigitalEcosystemHeroSection />
        <SevenApplicationsSection />
        <DigitalEarlyAccessSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}