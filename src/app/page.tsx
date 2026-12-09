import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BusinessEcosystemSection } from "@/components/home/BusinessEcosystemSection";
import { CorporateIntroSection } from "@/components/home/CorporateIntroSection";
import { DigitalEcosystemSection } from "@/components/home/DigitalEcosystemSection";
import { FoodNutritionSection } from "@/components/home/FoodNutritionSection";
import { FounderSection } from "@/components/home/FounderSection";
import { GlobalFoodSecuritySection } from "@/components/home/GlobalFoodSecuritySection";
import { GlobalPresenceSection } from "@/components/home/GlobalPresenceSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntegratedEcosystemSection } from "@/components/home/IntegratedEcosystemSection";
import { OurImpactSection } from "@/components/home/OurImpactSection";
import { PartnershipsSection } from "@/components/home/PartnershipsSection";
import { QualityCertificationSection } from "@/components/home/QualityCertificationSection";
import { ScientificInnovationSection } from "@/components/home/ScientificInnovationSection";

export default function Home() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <CorporateIntroSection />
        <BusinessEcosystemSection />
        <IntegratedEcosystemSection />
        <GlobalFoodSecuritySection />
        <ScientificInnovationSection />
        <DigitalEcosystemSection />
        <FoodNutritionSection />
        <QualityCertificationSection />
        <OurImpactSection />
        <GlobalPresenceSection />
        <FounderSection />
        <PartnershipsSection />
      </main>
      <SiteFooter />
    </div>
  );
}