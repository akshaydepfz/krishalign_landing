import type { Metadata } from "next";
import { CareerDepartmentsSection } from "@/components/careers/CareerDepartmentsSection";
import { CareerPathwaysSection } from "@/components/careers/CareerPathwaysSection";
import { CareersContactCtaSection } from "@/components/careers/CareersContactCtaSection";
import { CareersHeroSection } from "@/components/careers/CareersHeroSection";
import { EarlyCareersSection } from "@/components/careers/EarlyCareersSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Careers & Join KrishAlign | KrishAlign",
  description:
    "Grow your career in agriculture, science, food technology, and nutrition—multidisciplinary departments and early-career pathways.",
};

export default function CareersPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="globalImpact"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <CareersHeroSection />
        <CareerDepartmentsSection />
        <CareerPathwaysSection />
        <EarlyCareersSection />
        <CareersContactCtaSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}