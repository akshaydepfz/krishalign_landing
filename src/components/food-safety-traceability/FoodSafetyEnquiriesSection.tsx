import Link from "next/link";
import { routes } from "@/lib/routes";

export function FoodSafetyEnquiriesSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <p className="font-body text-body-md text-on-surface-dark">
            Traceability records, batch coding, and quality checkpoints are
            maintained per product line—aligned with credential registry updates
            on the certifications page.
          </p>
          <Link
            href={routes.productDetailsNutrition}
            className="font-label text-label-md text-accent underline underline-offset-4 hover:text-on-primary transition-colors self-start"
          >
            View product nutrition template
          </Link>
        </div>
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