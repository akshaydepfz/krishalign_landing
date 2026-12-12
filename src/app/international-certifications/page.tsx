import type { Metadata } from "next";
import { CertificationsEnquiriesSection } from "@/components/international-certifications/CertificationsEnquiriesSection";
import { CertificationsHeroSection } from "@/components/international-certifications/CertificationsHeroSection";
import { CredentialRegistrySection } from "@/components/international-certifications/CredentialRegistrySection";
import { DietaryRecognitionSection } from "@/components/international-certifications/DietaryRecognitionSection";
import { FoodSafetyCredentialsSection } from "@/components/international-certifications/FoodSafetyCredentialsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "International Certifications & Recognition | KrishAlign",
  description:
    "Regulatory and dietary credentials—transparent FSSAI, Vegetarian Society, and Vegan Society pathways per SKU.",
};

export default function InternationalCertificationsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="foodNutrition"
        partnerHref={routes.freshWellnessPartnerships}
      />
      <main className="flex-1">
        <CertificationsHeroSection />
        <DietaryRecognitionSection />
        <FoodSafetyCredentialsSection />
        <CredentialRegistrySection />
        <CertificationsEnquiriesSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}