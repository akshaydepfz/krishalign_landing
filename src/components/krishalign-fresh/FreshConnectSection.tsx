import Link from "next/link";
import { routes } from "@/lib/routes";

export function FreshConnectSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="bg-surface border border-outline-variant rounded-md p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
              From Harvest to Your Table.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Discover KrishAlign Fresh through mobile food discovery, connected
              delivery milestones, and partnerships with retail and institutional
              buyers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={routes.digitalEcosystem}
              className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              KrishAlign Fresh App
            </Link>
            <Link
              href={routes.deliveryApp}
              className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:border-primary transition-colors duration-state-change"
            >
              Delivery Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}