import Link from "next/link";
import { routes } from "@/lib/routes";

export function SustainabilityActionSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-wrap gap-3">
          <Link
            href={routes.globalVision}
            className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:bg-surface transition-colors duration-state-change"
          >
            Global Vision
          </Link>
          <Link
            href={routes.globalNutrition}
            className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:bg-surface transition-colors duration-state-change"
          >
            Global Nutrition
          </Link>
        </div>
        <Link
          href={routes.founderConnect}
          className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change shrink-0"
        >
          Partner With Us
        </Link>
      </div>
    </section>
  );
}