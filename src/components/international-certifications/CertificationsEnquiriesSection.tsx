import Link from "next/link";
import { routes } from "@/lib/routes";

export function CertificationsEnquiriesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="font-body text-body-md text-on-surface-dark max-w-xl">
          Credential updates publish per SKU as laboratory, regulatory, and
          dietary reviews complete—never ahead of formal confirmation.
        </p>
        <Link
          href={routes.freshWellnessPartnerships}
          className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          Partner With Us
        </Link>
      </div>
    </section>
  );
}