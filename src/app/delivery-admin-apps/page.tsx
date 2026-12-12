import type { Metadata } from "next";
import { AdministrationAppSection } from "@/components/delivery-admin-apps/AdministrationAppSection";
import { ConnectedChainSection } from "@/components/delivery-admin-apps/ConnectedChainSection";
import { DeliveryAdminHeroSection } from "@/components/delivery-admin-apps/DeliveryAdminHeroSection";
import { DeliveryAppSection } from "@/components/delivery-admin-apps/DeliveryAppSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "KrishAlign Delivery & Administration Applications | KrishAlign",
  description:
    "KrishAlign Delivery and Administration applications connecting farm-to-doorstep logistics with enterprise operations visibility.",
};

export default function DeliveryAdminAppsPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded
        activeNav="digitalEcosystem"
        partnerHref={routes.digitalEcosystemEarlyAccess}
      />
      <main className="flex-1">
        <DeliveryAdminHeroSection />
        <DeliveryAppSection />
        <AdministrationAppSection />
        <ConnectedChainSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}