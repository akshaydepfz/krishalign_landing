import Link from "next/link";
import { KrishAlignLogo } from "@/components/KrishAlignLogo";
import {
  SiteFooterLegalRow,
  SiteFooterLinks,
} from "@/components/SiteFooterLinks";
import { routes } from "@/lib/routes";

export function SiteFooterEcosystem() {
  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-outline/30">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-16">
        <div className="flex flex-col gap-10 pb-10 border-b border-outline/30">
          <div className="flex flex-col gap-4 max-w-md">
            <div className="flex items-center gap-3">
              <KrishAlignLogo size={28} />
              <span className="font-headline text-title-lg text-on-primary font-bold">
                KRISHALIGN
              </span>
            </div>
            <p className="font-headline text-title-md text-accent">
              From Soil Health to Human Health.
            </p>
            <p className="font-body text-body-sm text-on-surface-dark">
              KrishAlign Private Limited — Growing More. Nourishing Better.
            </p>
            <Link
              href={routes.enquiryForm}
              className="inline-flex w-fit px-5 py-3 rounded-sm bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity"
            >
              Partner With Us
            </Link>
          </div>
        </div>
        <SiteFooterLinks />
        <SiteFooterLegalRow />
      </div>
    </footer>
  );
}