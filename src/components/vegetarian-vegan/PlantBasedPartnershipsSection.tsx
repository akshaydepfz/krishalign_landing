import Link from "next/link";
import { routes } from "@/lib/routes";

export function PlantBasedPartnershipsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Retail & Institutional
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              Plant-Based Foods for Global Households.
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              Partner with KrishAlign for vegetarian and vegan ranges, export-ready
              labelling, and quality-readiness placeholders displayed per
              eligible SKU.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={routes.freshWellnessPartnerships}
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Partner With Us
            </Link>
            <Link
              href={routes.krishalignWellnessPortfolio}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              Wellness Portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}