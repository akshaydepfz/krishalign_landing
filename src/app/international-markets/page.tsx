import type { Metadata } from "next";
import { GlobalMapMarketsSection } from "@/components/international-markets/GlobalMapMarketsSection";
import { IndiaFoundationSection } from "@/components/international-markets/IndiaFoundationSection";
import { InternationalMarketsActionSection } from "@/components/international-markets/InternationalMarketsActionSection";
import { InternationalMarketsHeroSection } from "@/components/international-markets/InternationalMarketsHeroSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "India, UK & International Markets | KrishAlign",
  description:
    "Indian roots and global ambitions—established operations, UK and Europe development, and international market outlook.",
};

export default function InternationalMarketsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="globalImpact"
        partnerHref={routes.founderConnect}
      />
      <main className="flex-1">
        <InternationalMarketsHeroSection />
        <GlobalMapMarketsSection />
        <IndiaFoundationSection />
        <InternationalMarketsActionSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}