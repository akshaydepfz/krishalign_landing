import type { Metadata } from "next";
import { ContactEnquirySection } from "@/components/contact/ContactEnquirySection";
import { ContactHeroSection } from "@/components/contact/ContactHeroSection";
import { DirectEnquiryChannelsSection } from "@/components/contact/DirectEnquiryChannelsSection";
import { SiteFooterEcosystem } from "@/components/SiteFooterEcosystem";
import { SiteHeaderExpanded } from "@/components/SiteHeaderExpanded";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact & Business Enquiries | KrishAlign",
  description:
    "Connect with KrishAlign for agricultural services, food products, distribution, international business, and strategic partnerships.",
};

export default function ContactPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <SiteHeaderExpanded partnerHref={routes.enquiryForm} />
      <main className="flex-1">
        <ContactHeroSection />
        <ContactEnquirySection />
        <DirectEnquiryChannelsSection />
      </main>
      <SiteFooterEcosystem />
    </div>
  );
}