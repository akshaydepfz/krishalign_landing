import Link from "next/link";
import { routes } from "@/lib/routes";

export function FoodInnovationPartnershipsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Retail & Export
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Value-Added Foods for Global Shelves.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Collaborate on co-branded ranges, private-label value-added lines,
              and nutrition-forward product templates with clear quality
              readiness per SKU.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={routes.freshWellnessPartnerships}
              className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Partner With Us
            </Link>
            <Link
              href={routes.naturalFruitSweeteners}
              className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:bg-surface transition-colors duration-state-change"
            >
              Fruit Sweeteners
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}