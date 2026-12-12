import Link from "next/link";
import { routes } from "@/lib/routes";

export function FoodPartnershipsSection() {
  return (
    <section
      id="food-partnerships"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-surface-container-low border border-outline-variant rounded-md p-10 lg:p-14 flex flex-col gap-8">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Indian Agricultural Roots. Global Nutrition Ambitions.
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              From Soil Health. To Human Health.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Connect with KrishAlign Fresh and Wellness for retail, institutional
              nutrition, and international food partnerships.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href={routes.digitalEcosystem}
              className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Explore Fresh & Wellness Apps
            </Link>
            <Link
              href={routes.founderConnect}
              className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:border-primary transition-colors duration-state-change"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}